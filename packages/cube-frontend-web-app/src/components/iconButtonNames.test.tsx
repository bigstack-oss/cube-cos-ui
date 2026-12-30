// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { ReactElement } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n/i18n'
import { I18nProvider } from '../i18n/I18nProvider'
import { EventsRefreshButton } from '../pages/events/index/_components/EventsRefreshButton'
import { DeleteAction } from '../pages/maintenance/update/firmware/actions/delete/DeleteAction'
import { RemoveAction } from '../pages/maintenance/update/fixpack/actions/RemoveAction'
import { CopyButton } from './CopyButton'
import { TriggersStackCard } from './UpsertTriggers/_components/TriggersStackCard'

afterEach(async () => {
  cleanup()
  await act(() => i18n.changeLanguage('en-US'))
})

const triggerCard = (
  <TriggersStackCard
    title="card"
    tags={[]}
    onEditClick={vi.fn()}
    onRemoveClick={vi.fn()}
  />
)

const cases: [string, ReactElement, string, string][] = [
  ['copy', <CopyButton copyContent="text" />, 'Copy', '複製'],
  ['trigger card, edit', triggerCard, 'Edit', '編輯'],
  ['trigger card, delete', triggerCard, 'Delete', '刪除'],
  [
    'refresh events',
    <EventsRefreshButton onEventsRefresh={undefined} isEventsLoading={false} />,
    'Refresh',
    '重新整理',
  ],
  [
    'delete firmware',
    <DeleteAction state="blockedByUpdating" onClick={vi.fn()} />,
    'Delete',
    '刪除',
  ],
  [
    'delete fixpack',
    <RemoveAction state="blockedByInstalling" onClick={vi.fn()} />,
    'Delete',
    '刪除',
  ],
]

// These buttons show only an icon, so a screen reader needs the name.
describe('icon-only buttons', () => {
  it.each(cases)('%s has a name in both languages', async (_, ui, en, zh) => {
    render(<I18nProvider>{ui}</I18nProvider>)
    expect(screen.getByRole('button', { name: en })).toBeTruthy()

    await act(() => i18n.changeLanguage('zh-TW'))
    expect(screen.getByRole('button', { name: zh })).toBeTruthy()
  })
})
