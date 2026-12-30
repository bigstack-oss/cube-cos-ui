import { FunctionBarItem } from '@cube-frontend/ui-library'
import {
  MonochromeLogout,
  MonochromeNotification,
  MonochromeNotificationClipped,
} from '@bigstack-oss/cube-ui/icons'
import { Link, LinkProps } from 'react-router'
import { logoutApi } from '../api/cosApi'
import { UnreadNotificationDot } from '../components/UnreadNotificationDot'
import { CosRoutesEnum } from '../enum/routes'
import { useHasUnreadNotifications } from '../hooks/usePollNotifications/useHasUnreadNotifications'
import { useTranslation } from 'react-i18next'

export const useFunctionBarItems = (): FunctionBarItem[] => {
  const { t } = useTranslation()

  const hasUnreadNotifications = useHasUnreadNotifications()

  const notification: FunctionBarItem<LinkProps> = {
    Icon: hasUnreadNotifications
      ? MonochromeNotificationClipped
      : MonochromeNotification,
    hoverMessage: t('header.notifications'),
    container: {
      Component: Link,
      props: {
        className: 'relative',
        to: CosRoutesEnum.NOTIFICATIONS_PAGE,
      },
    },
    additionalElements: [
      hasUnreadNotifications && (
        <UnreadNotificationDot className="absolute right-[10px] top-[11px]" />
      ),
    ],
  }

  const logout: FunctionBarItem = {
    Icon: MonochromeLogout,
    hoverMessage: t('header.logout'),
    onClick: () => {
      logoutApi.logout()
    },
  }

  // TODO: Fix type issue to get rid of the `as` casting here.
  return [notification, logout] as FunctionBarItem[]
}
