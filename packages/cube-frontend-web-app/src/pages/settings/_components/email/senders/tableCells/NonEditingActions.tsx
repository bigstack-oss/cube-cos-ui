import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { MonochromeEdit } from '@bigstack-oss/cube-ui/icons'
import { IconActionButton } from '@cube-frontend/web-app/components/IconActionButton/IconActionButton'
import { EmailSenderRow } from '../emailSendersUtils'

type NonEditingActionsProps = {
  row: EmailSenderRow
  canVerify: boolean
  callbacks: NonEditingActionCallbacks
}

export type NonEditingActionCallbacks = {
  onEditClick: (rowId: string) => void
  onVerifyClick: (rowId: string) => void
}

export const NonEditingActions = (props: NonEditingActionsProps) => {
  const {
    row,
    canVerify,
    callbacks: { onEditClick, onVerifyClick },
  } = props

  const {
    isNew,
    accessVerified,
    isVerifying,
    status: { isUpdating },
  } = row

  const { t } = useTranslation()

  return (
    <div className="flex items-center justify-end gap-x-4">
      <IconActionButton
        Icon={MonochromeEdit}
        disabled={isUpdating || isVerifying}
        onClick={() => onEditClick(row.id)}
      />
      {!isNew && !accessVerified && (
        <CubeButton
          type="secondary"
          size="sm"
          usage="text-only"
          loading={isVerifying}
          disabled={isUpdating || !canVerify}
          onClick={() => onVerifyClick(row.id)}
        >
          {t('settings.emailSender.verify')}
        </CubeButton>
      )}
    </div>
  )
}
