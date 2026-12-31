import { useTranslation } from 'react-i18next'
import {
  CubeButton,
  CubeTooltip,
  CubeTooltipInformation,
} from '@bigstack-oss/cube-ui'
import { MonochromePlus } from '@bigstack-oss/cube-ui/icons'

export type SlackChannelsHeaderProps = {
  isCountLimitReached: boolean
  isRowsLoading: boolean
  onAddButtonClick: () => void
}

export const SlackChannelsHeader = (props: SlackChannelsHeaderProps) => {
  const { isCountLimitReached, isRowsLoading, onAddButtonClick } = props

  const { t } = useTranslation()

  const getHoverInfo = (): CubeTooltipInformation | undefined => {
    if (!isCountLimitReached) {
      return undefined
    }
    return {
      message: t('settings.slackChannels.limitReachedTooltip', { count: 10 }),
    }
  }

  return (
    <div className="flex items-center justify-between">
      <div className="secondary-h5 text-functional-title">
        {t('settings.slackChannels.title')}
      </div>
      <CubeTooltip hoverContent={getHoverInfo()}>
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
            {t('settings.slackChannels.addSlackChannel')}
          </CubeButton>
        </span>
      </CubeTooltip>
    </div>
  )
}
