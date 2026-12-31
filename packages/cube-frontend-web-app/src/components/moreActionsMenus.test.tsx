// @vitest-environment jsdom
import { ListNodeDevicesResponseDataInnerAvailabilityEnum } from '@cube-frontend/api'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ReactElement } from 'react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n/i18n'
import { I18nProvider } from '../i18n/I18nProvider'
import {
  StorageRowActions,
  StorageRowActionsProps,
} from '../pages/integrations/storages/_components/StorageRowActions'
import {
  RowActions,
  RowActionsProps,
} from '../pages/integrations/storages/models/_components/StoragesModelsTable/RowActions'
import { DeviceOverflowMenu } from '../pages/node/[name]/_components/devices/DeviceOverflowMenu'
import { DeviceRow } from '../pages/node/[name]/_components/devices/nodeDevicesUtils'

afterEach(async () => {
  cleanup()
  await act(() => i18n.changeLanguage('en-US'))
})

const setDefault = vi.fn()
const onRemoveDiskClick = vi.fn()

const storageRow = {
  name: 'nfs1',
  rowStates: { setDefault: {}, edit: {}, delete: {} },
} as StorageRowActionsProps['row']

const modelRow = {
  driver: 'nfs',
  state: { isProcessing: false },
} as RowActionsProps['row']

const deviceRow = {
  device: 'sda',
  availability: ListNodeDevicesResponseDataInnerAvailabilityEnum.InUse,
  osd: { daemons: [{ id: 'osd.0' }] },
} as DeviceRow

const storageMenu = (
  <StorageRowActions
    row={storageRow}
    rowActions={
      { setDefault } as unknown as StorageRowActionsProps['rowActions']
    }
  />
)

const modelMenu = (
  <RowActions row={modelRow} onReplace={vi.fn()} onRemove={vi.fn()} />
)

const deviceMenu = (
  <DeviceOverflowMenu
    row={deviceRow}
    onAddDiskClick={vi.fn()}
    onRemoveDiskClick={onRemoveDiskClick}
    onRemoveOSDsClick={vi.fn()}
    onRestartOSDsClick={vi.fn()}
  />
)

const renderMenu = (menu: ReactElement) =>
  render(
    <I18nProvider>
      <MemoryRouter>{menu}</MemoryRouter>
    </I18nProvider>,
  )

const openMenu = () => {
  const button = screen.getByRole('button', { name: 'More Actions' })
  button.focus()
  expect(document.activeElement).toBe(button)
  fireEvent.click(button)
  return button
}

describe('menus that open from a "..." button', () => {
  it.each([
    ['storage row', storageMenu],
    ['model row', modelMenu],
    ['device row', deviceMenu],
  ])('%s: the button has a name in both languages', async (_, menu) => {
    renderMenu(menu)
    expect(screen.getByRole('button', { name: 'More Actions' })).toBeTruthy()

    await act(() => i18n.changeLanguage('zh-TW'))
    expect(screen.getByRole('button', { name: '更多操作' })).toBeTruthy()
  })

  it.each([
    ['storage row', storageMenu, 'Set default storage', setDefault],
    ['device row', deviceMenu, 'Remove disk', onRemoveDiskClick],
  ])(
    '%s: an item runs its action, and focus returns to the button',
    (_, menu, name, action) => {
      renderMenu(menu)
      const button = openMenu()

      fireEvent.click(screen.getByRole('menuitem', { name }))

      expect(action).toHaveBeenCalledOnce()
      expect(document.activeElement).toBe(button)
    },
  )
})
