import { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CubeButton,
  CubeTooltip,
  CubeTooltipInformation,
} from '@bigstack-oss/cube-ui'
import { InstallActionState } from '../computeFixpacksActionState'

type InstallActionProps = {
  state: Exclude<InstallActionState, 'hidden'>
  onClick: () => void
}

export const InstallAction = (props: InstallActionProps) => {
  const { state, onClick: onClickProp } = props

  const isBlockedByOlderFixpack = state === 'blockedByOlderFixpack'
  const isBlockedByCheckingCephHealth = state === 'blockedByCheckingCephHealth'
  const isBlockedByUnhealthyCeph = state === 'blockedByUnhealthyCeph'

  const { t } = useTranslation()

  const getHoverTooltipContent = (): CubeTooltipInformation | undefined => {
    if (isBlockedByOlderFixpack) {
      return {
        message: t(
          'maintenance.update.fixpack.installTooltip.requirePriorVersions',
        ),
      }
    }

    if (isBlockedByUnhealthyCeph) {
      return {
        message: t('maintenance.update.fixpack.installTooltip.unhealthyCeph'),
      }
    }

    return undefined
  }

  const onClick = (e: MouseEvent<HTMLButtonElement>): void => {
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
            isBlockedByOlderFixpack ||
            isBlockedByCheckingCephHealth ||
            isBlockedByUnhealthyCeph
          }
          onClick={onClick}
        >
          {state === 'inProgress'
            ? t('maintenance.update.fixpack.installing')
            : t('maintenance.update.fixpack.install')}
        </CubeButton>
      </span>
    </CubeTooltip>
  )
}
