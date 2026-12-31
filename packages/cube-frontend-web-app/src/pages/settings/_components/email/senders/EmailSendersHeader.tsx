import { useTranslation } from 'react-i18next'
import { CubeButton, CubeTooltip } from '@bigstack-oss/cube-ui'
import {
  MonochromeInformationCircleFilled,
  MonochromePlus,
} from '@bigstack-oss/cube-ui/icons'

export type EmailSendersHeaderProps = {
  isAddButtonVisible: boolean
  onAddButtonClick: () => void
}

export const EmailSendersHeader = (props: EmailSendersHeaderProps) => {
  const { isAddButtonVisible, onAddButtonClick } = props

  const { t } = useTranslation()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-x-2">
        <p className="secondary-h5 text-functional-title">
          {t('settings.emailSender.title')}
        </p>
        <CubeTooltip
          hoverContent={{
            message: t('settings.emailSender.title.tooltip', { count: 10 }),
          }}
        >
          <MonochromeInformationCircleFilled className="icon-md text-functional-border-divider" />
        </CubeTooltip>
      </div>
      {isAddButtonVisible && (
        <CubeButton
          type="secondary"
          usage="icon-left"
          Icon={MonochromePlus}
          size="sm"
          onClick={onAddButtonClick}
        >
          {t('settings.emailSender.addEmailSender')}
        </CubeButton>
      )}
    </div>
  )
}
