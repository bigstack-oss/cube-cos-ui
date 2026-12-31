import {
  CubeButton,
  CubeTooltip,
  CubeTooltipInformation,
} from '@bigstack-oss/cube-ui'
import { MonochromeDelete } from '@bigstack-oss/cube-ui/icons'
import { MouseEvent } from 'react'
import { DeleteActionState } from '../../computeFirmwaresActionState'
import { useTranslation } from 'react-i18next'

type DeleteActionProps = {
  state: DeleteActionState
  onClick: () => void
}

export const DeleteAction = (props: DeleteActionProps) => {
  const { state, onClick: onClickProp } = props

  const { t } = useTranslation()

  const isBlockedByUpdating = state === 'blockedByUpdating'

  const getHoverTooltipContent = (): CubeTooltipInformation | undefined => {
    if (isBlockedByUpdating) {
      return {
        message: t(
          'maintenance.update.firmware.deleteTooltip.blockedByUpgraded',
        ),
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
          usage="icon-only"
          Icon={MonochromeDelete}
          aria-label={t('common.action.delete')}
          disabled={isBlockedByUpdating}
          onClick={onClick}
        />
      </span>
    </CubeTooltip>
  )
}
