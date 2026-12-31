import { useTranslation } from 'react-i18next'
import { ListNodeDevicesResponseDataInnerAvailabilityEnum } from '@cube-frontend/api'
import {
  CubeOverflowMenu,
  type CubeOverflowMenuItemProps,
} from '@bigstack-oss/cube-ui'
import { MoreActionsButton } from '@cube-frontend/web-app/components/MoreActionsButton'
import { DeviceRow } from './nodeDevicesUtils'

type DeviceOverflowMenuProps = {
  row: DeviceRow
  onAddDiskClick: () => void
  onRemoveDiskClick: () => void
  onRemoveOSDsClick: () => void
  onRestartOSDsClick: () => void
}

export const DeviceOverflowMenu = (props: DeviceOverflowMenuProps) => {
  const {
    row,
    onAddDiskClick,
    onRemoveDiskClick,
    onRemoveOSDsClick,
    onRestartOSDsClick,
  } = props

  const { t } = useTranslation()

  const getDiskActions = (): CubeOverflowMenuItemProps[] => {
    const actions: CubeOverflowMenuItemProps[] = []

    const canAdd =
      row.availability ===
      ListNodeDevicesResponseDataInnerAvailabilityEnum.Available
    const canRemove =
      row.availability ===
      ListNodeDevicesResponseDataInnerAvailabilityEnum.InUse

    if (canAdd) {
      actions.push({
        title: t('nodes.details.devices.addDisk'),
        onClick: onAddDiskClick,
      })
    }

    if (canRemove) {
      actions.push({
        title: t('nodes.details.devices.removeDisk'),
        onClick: onRemoveDiskClick,
      })
    }

    return actions
  }

  const getOSDActions = (): CubeOverflowMenuItemProps[] => {
    if (!row.osd.daemons.length) return []

    return [
      {
        title: t('nodes.details.devices.removeOSDs'),
        onClick: onRemoveOSDsClick,
      },
      {
        title: t('nodes.details.devices.restartOSDs'),
        onClick: onRestartOSDsClick,
      },
    ]
  }

  const diskActions = getDiskActions()

  const osdActions = getOSDActions()

  if (!diskActions.length && !osdActions.length) return null

  return (
    <CubeOverflowMenu triggerElement={<MoreActionsButton />}>
      {diskActions.map((itemProps) => (
        <CubeOverflowMenu.Item key={itemProps.title} {...itemProps} />
      ))}
      {diskActions.length > 0 && osdActions.length > 0 && (
        <CubeOverflowMenu.Divider />
      )}
      {osdActions.map((itemProps) => (
        <CubeOverflowMenu.Item key={itemProps.title} {...itemProps} />
      ))}
    </CubeOverflowMenu>
  )
}
