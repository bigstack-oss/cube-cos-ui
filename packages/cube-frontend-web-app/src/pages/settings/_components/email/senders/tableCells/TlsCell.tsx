import { useTranslation } from 'react-i18next'
import { EmailSenderTls } from '@cube-frontend/api'
import { CubeTooltip } from '@bigstack-oss/cube-ui'
import { MonochromeInformationCircle } from '@bigstack-oss/cube-ui/icons'
import { CosDropdown } from '@cube-frontend/ui-library'
import {
  EmailSenderForUi,
  EmailSenderRow,
  emailSenderTlsOptions,
} from '../emailSendersUtils'

type TlsCellProps = {
  row: EmailSenderRow
  onFieldChange: (payload: Partial<EmailSenderForUi>) => void
}

export const TlsCell = (props: TlsCellProps) => {
  const { row, onFieldChange } = props

  const { t } = useTranslation()

  const {
    tls,
    isNew,
    isEditing,
    status: { isUpdating },
  } = row

  const tlsLabels: Record<EmailSenderTls, string> = {
    [EmailSenderTls.None]: t('settings.emailSender.tls.none'),
    [EmailSenderTls.Opportunistic]: t('settings.emailSender.tls.opportunistic'),
    [EmailSenderTls.Mandatory]: t('settings.emailSender.tls.mandatory'),
  }

  if (!isEditing) {
    if (isNew) {
      return ''
    }
    return tlsLabels[tls]
  }

  return (
    <div className="flex items-center gap-x-2">
      <CosDropdown
        size="sm"
        type="radio"
        selectedItems={[tls]}
        disabled={isUpdating}
      >
        <CosDropdown.Trigger>{tlsLabels[tls]}</CosDropdown.Trigger>
        <CosDropdown.Menu>
          {emailSenderTlsOptions.map((option) => (
            <CosDropdown.Item
              key={option}
              item={option}
              onClick={() => onFieldChange({ tls: option })}
            >
              {tlsLabels[option]}
            </CosDropdown.Item>
          ))}
        </CosDropdown.Menu>
      </CosDropdown>
      {/* Test and alert mail both follow the policy, but Opportunistic accepts
          any certificate, so say that only Mandatory verifies it. */}
      <CubeTooltip
        hoverContent={{
          message: t('settings.emailSender.tls.tooltip'),
        }}
      >
        <MonochromeInformationCircle className="icon-md text-functional-text-light" />
      </CubeTooltip>
    </div>
  )
}
