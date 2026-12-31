import { useTranslation } from 'react-i18next'
import { CubeToggle } from '@bigstack-oss/cube-ui'
import { EmailSenderForUi, EmailSenderRow } from '../emailSendersUtils'

type AuthCellProps = {
  row: EmailSenderRow
  onFieldChange: (payload: Partial<EmailSenderForUi>) => void
}

export const AuthCell = (props: AuthCellProps) => {
  const { row, onFieldChange } = props

  const { t } = useTranslation()

  const {
    auth,
    isNew,
    isEditing,
    status: { isUpdating },
  } = row

  if (!isEditing) {
    if (isNew) {
      return ''
    }
    return auth
      ? t('settings.emailSender.auth.on')
      : t('settings.emailSender.auth.off')
  }

  return (
    <CubeToggle
      aria-label={t('settings.emailSender.auth')}
      checked={auth}
      disabled={isUpdating}
      onCheckedChange={(isOn) => onFieldChange({ auth: isOn })}
    />
  )
}
