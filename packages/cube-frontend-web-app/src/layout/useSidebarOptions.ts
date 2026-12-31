import { SideBarComboboxOptionProps } from '@cube-frontend/ui-library'
import {
  MonochromeEvent,
  MonochromeHome01,
  MonochromeIntegration,
  MonochromeMaintenance,
  MonochromeNode,
  MonochromeSettings,
} from '@bigstack-oss/cube-ui/icons'
import { useLocation, useNavigate } from 'react-router'
import { CosRoutesEnum } from '../enum/routes'
import { useTranslation } from 'react-i18next'

export const useSidebarOptions = (): SideBarComboboxOptionProps[] => {
  const { t } = useTranslation()

  const { pathname } = useLocation()

  const navigate = useNavigate()

  const options: SideBarComboboxOptionProps[] = [
    {
      Icon: MonochromeHome01,
      label: t('sidebar.home'),
      isSelected: pathname.startsWith(CosRoutesEnum.HOME_PAGE),
      onClick: () => navigate(CosRoutesEnum.HOME_PAGE),
    },
    {
      Icon: MonochromeNode,
      label: t('sidebar.nodes'),
      isSelected: pathname.startsWith(CosRoutesEnum.NODES_PAGE),
      onClick: () => navigate(CosRoutesEnum.NODES_PAGE),
    },
    {
      Icon: MonochromeIntegration,
      label: t('sidebar.integrations'),
      isSelected: pathname.startsWith(CosRoutesEnum.INTEGRATIONS_PAGE),
      onClick: () => navigate(CosRoutesEnum.INTEGRATIONS_APPLICATIONS_PAGE),
    },
    {
      Icon: MonochromeMaintenance,
      label: t('sidebar.maintenance'),
      isSelected: pathname.startsWith(CosRoutesEnum.MAINTENANCE_PAGE),
      onClick: () => navigate(CosRoutesEnum.MAINTENANCE_SUPPORT_FILES_PAGE),
    },
    {
      Icon: MonochromeEvent,
      label: t('sidebar.events'),
      isSelected: pathname.startsWith(CosRoutesEnum.EVENTS_PAGE),
      onClick: () => navigate(CosRoutesEnum.EVENTS_PAGE),
    },
    {
      Icon: MonochromeSettings,
      label: t('sidebar.settings'),
      isSelected: pathname.startsWith(CosRoutesEnum.SETTINGS_PAGE),
      onClick: () => navigate(CosRoutesEnum.SETTINGS_PAGE),
    },
  ]

  return options
}
