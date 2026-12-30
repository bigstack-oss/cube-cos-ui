import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { MonochromeX } from '@bigstack-oss/cube-ui/icons'
import { EmailSenderRow } from '../emailSendersUtils'

type EditingActionsProps = {
  row: EmailSenderRow
  canSave: boolean
  callbacks: EditingActionCallbacks
}

export type EditingActionCallbacks = {
  onSaveClick: (rowId: string) => Promise<void>
  onCancelEditClick: (rowId: string) => void
}

export const EditingActions = (props: EditingActionsProps) => {
  const {
    row,
    canSave,
    callbacks: { onSaveClick, onCancelEditClick },
  } = props

  const { isUpdating } = row.status

  const { t } = useTranslation()

  return (
    <div className="flex items-center justify-end gap-x-2">
      <CubeButton
        usage="text-only"
        loading={isUpdating}
        disabled={!canSave}
        onClick={() => onSaveClick(row.id)}
      >
        {t('settings.emailSender.save')}
      </CubeButton>
      <CubeButton
        className="rounded-full text-functional-text"
        type="ghost"
        usage="icon-only"
        Icon={MonochromeX}
        aria-label={t('common.action.cancel')}
        disabled={isUpdating}
        onClick={() => onCancelEditClick(row.id)}
      />
    </div>
  )
}
