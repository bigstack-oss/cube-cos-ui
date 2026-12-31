import { Link, Outlet, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CubeTabs } from '@bigstack-oss/cube-ui'
import { links } from './links'
import { TopLicenseNagging } from './_components/TopLicenseNagging'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'

export const MaintenanceLayout = () => {
  const location = useLocation()

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-4">
      <TopLicenseNagging />
      <CubeTabs>
        <Link to={links.supportFiles}>
          <CubeTabs.Tab isActive={location.pathname === links.supportFiles}>
            {t('maintenance.supportFiles.title')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.tunings}>
          <CubeTabs.Tab isActive={location.pathname === links.tunings}>
            {t('maintenance.tunings.title')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.license}>
          <CubeTabs.Tab isActive={location.pathname === links.license}>
            {t('maintenance.license.title')}
          </CubeTabs.Tab>
        </Link>
        <Link to={links.updateFirmware}>
          <CubeTabs.Tab
            isActive={location.pathname.startsWith(
              CosRoutesEnum.MAINTENANCE_UPDATE_PAGE,
            )}
          >
            {t('maintenance.update.title')}
          </CubeTabs.Tab>
        </Link>
      </CubeTabs>
      <Outlet />
    </div>
  )
}
