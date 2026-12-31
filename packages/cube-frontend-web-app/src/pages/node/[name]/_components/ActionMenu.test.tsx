// @vitest-environment jsdom
import {
  DataCenter,
  Node,
  NodeStatusEnum,
  OperateNodeIpmiOperationEnum,
} from '@cube-frontend/api'
import { nodesApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { I18nProvider } from '../../../../i18n/I18nProvider'
import { ActionMenu } from './ActionMenu'

vi.mock('@cube-frontend/web-app/api/cosApi', () => ({
  nodesApi: { operateNodeIpmi: vi.fn().mockResolvedValue(undefined) },
}))

afterEach(cleanup)

const renderActionMenu = () =>
  render(
    <I18nProvider>
      <DataCenterContext.Provider
        value={{
          dataCenter: { name: 'dc1' } as DataCenter,
          fetchDataCenters: undefined,
          isLoading: false,
        }}
      >
        <ActionMenu
          node={
            {
              hostname: 'node-1',
              status: NodeStatusEnum.Up,
              ipmi: { isConnected: true },
            } as Node
          }
          onCreateSupportFileClick={vi.fn()}
        />
      </DataCenterContext.Provider>
    </I18nProvider>,
  )

const openPowerOffDialog = () => {
  const button = screen.getByRole('button', { name: 'Action' })
  button.focus()
  fireEvent.click(button)
  fireEvent.click(screen.getByRole('menuitem', { name: 'Power off' }))
  return { button, dialog: screen.getByRole('dialog') }
}

it('powers off the node only after the user confirms', async () => {
  renderActionMenu()
  const { dialog } = openPowerOffDialog()
  expect(nodesApi.operateNodeIpmi).not.toHaveBeenCalled()

  await act(async () => {
    fireEvent.click(within(dialog).getByRole('button', { name: 'Confirm' }))
  })

  expect(nodesApi.operateNodeIpmi).toHaveBeenCalledExactlyOnceWith({
    dataCenter: 'dc1',
    nodeName: 'node-1',
    operation: OperateNodeIpmiOperationEnum.Poweroff,
  })
})

it('opens the dialog outside the menu, and gives focus back to the button', () => {
  renderActionMenu()
  const { button, dialog } = openPowerOffDialog()
  expect(dialog.contains(document.activeElement)).toBe(true)

  fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))

  expect(document.activeElement).toBe(button)
})
