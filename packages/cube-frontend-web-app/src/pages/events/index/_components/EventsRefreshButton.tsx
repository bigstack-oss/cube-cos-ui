import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { MonochromeArrowRefresh02 } from '@bigstack-oss/cube-ui/icons'
import { GetEventsResponseData } from '@cube-frontend/api'

type EventsRefreshButtonProps = {
  onEventsRefresh: (() => Promise<GetEventsResponseData>) | undefined
  isEventsLoading: boolean
}

export const EventsRefreshButton = (props: EventsRefreshButtonProps) => {
  const { onEventsRefresh, isEventsLoading } = props

  const { t } = useTranslation()

  const handleEventsRefresh = () => {
    onEventsRefresh?.()
  }

  return (
    <CubeButton
      type="secondary"
      usage="icon-only"
      Icon={MonochromeArrowRefresh02}
      aria-label={t('common.action.refresh')}
      loading={isEventsLoading}
      onClick={handleEventsRefresh}
    />
  )
}
