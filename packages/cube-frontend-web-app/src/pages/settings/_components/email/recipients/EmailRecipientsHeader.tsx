import { useTranslation } from 'react-i18next'
import {
  CubeButton,
  CubeTooltip,
  CubeTooltipInformation,
} from '@bigstack-oss/cube-ui'
import {
  MonochromeInformationCircleFilled,
  MonochromePlus,
} from '@bigstack-oss/cube-ui/icons'

export type EmailRecipientsHeaderProps = {
  isCountLimitReached: boolean
  isRowsLoading: boolean
  onAddButtonClick: () => void
}

export const EmailRecipientsHeader = (props: EmailRecipientsHeaderProps) => {
  const { isCountLimitReached, isRowsLoading, onAddButtonClick } = props

  const { t } = useTranslation()

  const getAddButtonHoverInfo = (): CubeTooltipInformation | undefined => {
    if (!isCountLimitReached) {
      return undefined
    }
    return {
      message: t('settings.emailRecipients.limitReachedTooltip'),
    }
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-x-2">
        <p className="secondary-h5 text-functional-title">
          {t('settings.emailRecipients.title')}
        </p>
        <CubeTooltip
          hoverContent={{
            message: t('settings.emailRecipients.title.tooltip', { count: 10 }),
          }}
        >
          <MonochromeInformationCircleFilled className="icon-md text-functional-border-divider" />
        </CubeTooltip>
      </div>
      <CubeTooltip hoverContent={getAddButtonHoverInfo()}>
        {/* Wrap the button with a <span> because the hover event doesn't work
        when the button is disabled, but we still need it for the tooltip. */}
        <span>
          <CubeButton
            type="secondary"
            usage="icon-left"
            Icon={MonochromePlus}
            size="sm"
            disabled={isCountLimitReached || isRowsLoading}
            onClick={onAddButtonClick}
          >
            {t('settings.emailRecipients.addEmailRecipient')}
          </CubeButton>
        </span>
      </CubeTooltip>
    </div>
  )
}
