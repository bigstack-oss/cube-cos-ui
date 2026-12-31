// @vitest-environment jsdom
import { NodeLicenseCurrentStatus, NodeRole } from '@cube-frontend/api'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import i18n from '@cube-frontend/web-app/i18n/i18n'
import { I18nProvider } from '@cube-frontend/web-app/i18n/I18nProvider'
import { NodeTable, NodeTableProps } from './NodeTable'

dayjs.extend(duration)

beforeAll(() => {
  // jsdom has no ResizeObserver, which the usage bars need.
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
})

afterEach(async () => {
  cleanup()
  await act(() => i18n.changeLanguage('en-US'))
})

const usage = { usedPercent: 10 }

const toRow = (id: string, managementIP: string) =>
  ({
    id,
    hostname: id,
    managementIP,
    role: NodeRole.Compute,
    license: { status: { current: NodeLicenseCurrentStatus.Unlicense } },
    vcpu: usage,
    memory: usage,
    storage: usage,
    uptimeSeconds: 60,
    status: 'up',
  }) as unknown as NonNullable<NodeTableProps['rows']>[number]

// In text order, 10.0.0.10 comes before 10.0.0.9.
const rows = [
  toRow('node-b', '10.0.0.9'),
  toRow('node-c', '10.0.0.10'),
  toRow('node-a', '10.0.0.2'),
]

const renderTable = () =>
  render(
    <I18nProvider>
      <MemoryRouter>
        <NodeTable
          rows={rows}
          selectedRowIds={[]}
          showHeaderCheckbox={false}
          onCheckChange={vi.fn()}
        />
      </MemoryRouter>
    </I18nProvider>,
  )

const getHostnames = () =>
  screen.getAllByText(/^node-[abc]$/).map((element) => element.textContent)

const getIpHeader = (name = 'Management IP') =>
  screen.getByRole('columnheader', { name })

describe('NodeTable sorting by management IP', () => {
  it('sorts by number when the header text is clicked', () => {
    renderTable()
    expect(getHostnames()).toEqual(['node-b', 'node-c', 'node-a'])

    fireEvent.click(screen.getByText('Management IP'))
    const firstOrder = getHostnames()
    fireEvent.click(screen.getByText('Management IP'))
    const secondOrder = getHostnames()

    const ascending = ['node-a', 'node-b', 'node-c']
    const descending = ['node-c', 'node-b', 'node-a']
    expect([firstOrder, secondOrder]).toContainEqual(ascending)
    expect([firstOrder, secondOrder]).toContainEqual(descending)

    fireEvent.click(screen.getByText('Management IP'))
    expect(getHostnames()).toEqual(['node-b', 'node-c', 'node-a'])
  })

  it.each([
    ['en-US', 'Management IP'],
    ['zh-TW', '管理 IP'],
  ])(
    '%s: the header is a named button that says how the column is sorted',
    async (language, name) => {
      await act(() => i18n.changeLanguage(language))
      renderTable()
      const header = getIpHeader(name)
      expect(header.getAttribute('aria-sort')).toBe('none')

      const button = within(header).getByRole('button', { name })
      button.focus()
      expect(document.activeElement).toBe(button)
      fireEvent.click(button)
      expect(header.getAttribute('aria-sort')).toMatch(/^(a|de)scending$/)
    },
  )
})
