import { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CubeButton,
  CubeTooltip,
  CubeTooltipInformation,
} from '@bigstack-oss/cube-ui'
import { UpdateActionState } from '../../computeFirmwaresActionState'

type UpdateActionProps = {
  state: UpdateActionState
  onClick: () => void
}

export const UpdateAction = (props: UpdateActionProps) => {
  const { state, onClick: onClickProp } = props

  const isInProgress = state === 'inProgress'
  const isBlockedByOlderFirmware = state === 'blockedByOlderFirmware'
  const isBlockedByCheckingCephHealth = state === 'blockedByCheckingCephHealth'
  const isBlockedByUnhealthyCeph = state === 'blockedByUnhealthyCeph'

  const { t } = useTranslation()

  const getHoverTooltipContent = (): CubeTooltipInformation | undefined => {
    if (isBlockedByOlderFirmware) {
      return {
        message: t(
          'maintenance.update.firmware.updateTooltip.requirePriorVersions',
        ),
      }
    }

    if (isBlockedByUnhealthyCeph) {
      return {
        message: t('maintenance.update.firmware.updateTooltip.unhealthyCeph'),
      }
    }

    return undefined
  }

  const onClick = (e: MouseEvent<HTMLButtonElement>): void => {
    // Stop propagation because the table row is clickable.
    e.stopPropagation()
    onClickProp()
  }

  return (
    <CubeTooltip hoverContent={getHoverTooltipContent()}>
      {/* Wrap the button with a <span> because the hover event doesn't work
      when the button is disabled. */}
      <span>
        <CubeButton
          type="ghost"
          disabled={
            isBlockedByOlderFirmware ||
            isBlockedByCheckingCephHealth ||
            isBlockedByUnhealthyCeph
          }
          onClick={onClick}
        >
          {isInProgress
            ? t('maintenance.update.firmware.updating')
            : t('maintenance.update.firmware.update')}
        </CubeButton>
      </span>
    </CubeTooltip>
  )
}
