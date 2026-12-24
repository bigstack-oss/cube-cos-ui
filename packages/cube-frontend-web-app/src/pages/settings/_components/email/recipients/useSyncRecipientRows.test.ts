// @vitest-environment jsdom
import {
  EmailRecipientResponse,
  SettingStatusCurrentEnum,
} from '@cube-frontend/api'
import { renderHook } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { EmailRecipientRow } from './emailRecipientsUtils'
import { useSyncRecipientRows } from './useSyncRecipientRows'

const recipient = (
  current: SettingStatusCurrentEnum,
  isUpdating: boolean,
): EmailRecipientResponse => ({
  address: 'ops@example.com',
  note: '',
  status: { current, isUpdating },
})

const useRows = (recipientsFromApi: EmailRecipientResponse[] | undefined) => {
  const [rows, setRows] = useState<EmailRecipientRow[]>([])
  useSyncRecipientRows(recipientsFromApi, rows.length, setRows)
  return rows
}

type Props = { recipients: EmailRecipientResponse[] | undefined }

describe('useSyncRecipientRows', () => {
  // The settings page polls the settings, and a poll that fails, as while cube-cos-api
  // restarts, leaves no recipients until the next one.
  it('keeps the rows through a failed poll and syncs on the next one', () => {
    const initialProps: Props = {
      recipients: [recipient(SettingStatusCurrentEnum.Updating, true)],
    }
    const { result, rerender } = renderHook(
      (props: Props) => useRows(props.recipients),
      { initialProps },
    )
    expect(result.current).toHaveLength(1)

    rerender({ recipients: undefined })
    expect(result.current).toHaveLength(1)
    expect(result.current[0].status.isUpdating).toBe(true)

    rerender({ recipients: [recipient(SettingStatusCurrentEnum.Ok, false)] })
    expect(result.current[0].status).toEqual({
      current: SettingStatusCurrentEnum.Ok,
      isUpdating: false,
    })
  })
})
