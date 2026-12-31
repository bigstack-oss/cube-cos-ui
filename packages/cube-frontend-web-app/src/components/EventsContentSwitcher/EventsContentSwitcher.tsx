import { useTranslation } from 'react-i18next'
import { GetEventsTypeEnum } from '@cube-frontend/api'
import { CubeContentSwitcher } from '@bigstack-oss/cube-ui'

type EventsContentSwitcherProps = {
  activeTab: GetEventsTypeEnum
  onEventsTypeChange: (type: GetEventsTypeEnum) => void
}

export const EventsContentSwitcher = (props: EventsContentSwitcherProps) => {
  const { activeTab, onEventsTypeChange: handleTabChange } = props

  const { t } = useTranslation()

  return (
    <CubeContentSwitcher variant="radius" className="rounded-full bg-white">
      {Object.values(GetEventsTypeEnum).map((tab) => (
        <CubeContentSwitcher.Item
          key={tab}
          isActive={tab === activeTab}
          onClick={() => handleTabChange(tab)}
        >
          {t(`events.${tab}`)}
        </CubeContentSwitcher.Item>
      ))}
    </CubeContentSwitcher>
  )
}
