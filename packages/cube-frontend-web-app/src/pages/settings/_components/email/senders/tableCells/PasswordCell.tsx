import { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { CubeTooltip } from '@bigstack-oss/cube-ui'
import { MonochromeInformationCircle } from '@bigstack-oss/cube-ui/icons'
import { CosTableInput } from '@cube-frontend/ui-library'
import { EmailSenderRow } from '../emailSendersUtils'

type PasswordCellProps = {
  row: EmailSenderRow
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const mask = '*'.repeat(10)

export const PasswordCell = (props: PasswordCellProps) => {
  const { row, onChange } = props

  const { t } = useTranslation()

  const {
    auth,
    password,
    isNew,
    isEditing,
    status: { isUpdating },
  } = row

  if (!isEditing) {
    if (isNew || !auth) {
      return ''
    }
    return mask
  }

  return (
    <div className="flex items-center gap-x-2">
      <CosTableInput
        name={'password' satisfies keyof EmailSenderRow}
        type="password"
        className="w-20"
        value={password}
        hideErrorIcon={true}
        disabled={isUpdating || !auth}
        onChange={onChange}
      />
      {!isNew && (
        <CubeTooltip
          hoverContent={{
            message: t('settings.emailSender.password.tooltip'),
          }}
        >
          <MonochromeInformationCircle className="icon-md text-functional-text-light" />
        </CubeTooltip>
      )}
    </div>
  )
}
