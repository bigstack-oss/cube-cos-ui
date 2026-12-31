import { useTranslation } from 'react-i18next'
import { Link, Outlet, useLocation } from 'react-router'
import { CubeTabs } from '@bigstack-oss/cube-ui'
import { links } from './links'

export const EventsLayout = () => {
  const location = useLocation()

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-4 px-2 py-1">
      <CubeTabs>
        <Link to={links.events}>
          <CubeTabs.Tab isActive={location.pathname === links.events}>
            {t('events.tabs.events')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.triggers}>
          <CubeTabs.Tab isActive={location.pathname === links.triggers}>
            {t('events.tabs.triggers')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.chart}>
          <CubeTabs.Tab isActive={location.pathname === links.chart}>
            {t('events.tabs.chart')}
          </CubeTabs.Tab>
        </Link>
      </CubeTabs>
      <Outlet />
    </div>
  )
}
