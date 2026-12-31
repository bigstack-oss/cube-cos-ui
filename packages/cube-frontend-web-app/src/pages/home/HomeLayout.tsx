import { CubeTabs } from '@bigstack-oss/cube-ui'
import { Link, Outlet, useLocation } from 'react-router'
import { links } from './links'
import { useTranslation } from 'react-i18next'

export const HomeLayout = () => {
  const location = useLocation()

  const { t } = useTranslation()

  return (
    <div>
      <CubeTabs>
        <Link to={links.overview}>
          <CubeTabs.Tab isActive={location.pathname === links.overview}>
            {t('home.tabs.overview')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.chart}>
          <CubeTabs.Tab isActive={location.pathname === links.chart}>
            {t('home.tabs.chart')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.health}>
          <CubeTabs.Tab isActive={location.pathname.startsWith(links.health)}>
            {t('home.tabs.health')}
          </CubeTabs.Tab>
        </Link>
      </CubeTabs>
      <Outlet />
    </div>
  )
}
