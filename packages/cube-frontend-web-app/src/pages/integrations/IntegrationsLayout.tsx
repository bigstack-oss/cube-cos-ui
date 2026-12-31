import { Link, Outlet, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CubeTabs } from '@bigstack-oss/cube-ui'
import { links } from './links'

export const IntegrationsLayout = () => {
  const location = useLocation()

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-4">
      <CubeTabs>
        <Link to={links.application}>
          <CubeTabs.Tab isActive={location.pathname === links.application}>
            {t('integrations.applications.title')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.storage}>
          <CubeTabs.Tab isActive={location.pathname.startsWith(links.storage)}>
            {t('integrations.storages.title')}
          </CubeTabs.Tab>
        </Link>
      </CubeTabs>
      <Outlet />
    </div>
  )
}
