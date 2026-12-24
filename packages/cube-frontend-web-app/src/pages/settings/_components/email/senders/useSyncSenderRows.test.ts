// @vitest-environment jsdom
import {
  EmailSenderResponse,
  EmailSenderTls,
  SettingStatusCurrentEnum,
} from '@cube-frontend/api'
import { renderHook } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { EmailSenderRow } from './emailSendersUtils'
import { useSyncSenderRows } from './useSyncSenderRows'

const sender = (
  current: SettingStatusCurrentEnum,
  isUpdating: boolean,
): EmailSenderResponse => ({
  host: 'relay.example.internal',
  port: 25,
  auth: false,
  tls: EmailSenderTls.None,
  from: 'noreply@example.com',
  accessVerified: true,
  status: { current, isUpdating },
})

const useRows = (sendersFromApi: EmailSenderResponse[] | undefined) => {
  const [rows, setRows] = useState<EmailSenderRow[]>([])
  useSyncSenderRows(sendersFromApi, rows.length, setRows)
  return rows
}

type Props = { senders: EmailSenderResponse[] | undefined }

describe('useSyncSenderRows', () => {
  // The settings page polls the settings, and a poll that fails, as while cube-cos-api
  // restarts, leaves no senders until the next one.
  it('keeps the rows through a failed poll and syncs on the next one', () => {
    const initialProps: Props = {
      senders: [sender(SettingStatusCurrentEnum.Updating, true)],
    }
    const { result, rerender } = renderHook(
      (props: Props) => useRows(props.senders),
      { initialProps },
    )
    expect(result.current).toHaveLength(1)

    rerender({ senders: undefined })
    expect(result.current).toHaveLength(1)
    expect(result.current[0].status.isUpdating).toBe(true)

    rerender({ senders: [sender(SettingStatusCurrentEnum.Ok, false)] })
    expect(result.current[0].status).toEqual({
      current: SettingStatusCurrentEnum.Ok,
      isUpdating: false,
    })
  })
})
