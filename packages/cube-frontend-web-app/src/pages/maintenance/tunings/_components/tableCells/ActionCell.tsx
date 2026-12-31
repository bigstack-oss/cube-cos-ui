import {
  CubeToggle,
  CubeTooltip,
  CubeTooltipInformation,
} from '@bigstack-oss/cube-ui'
import {
  MonochromeArrowRotateLeft01,
  MonochromeEdit,
} from '@bigstack-oss/cube-ui/icons'
import { IconActionButton } from '@cube-frontend/web-app/components/IconActionButton/IconActionButton'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'
import {
  EditTuningsInitialData,
  useEditTuningsStore,
} from '@cube-frontend/web-app/stores/editTuningsStore'
import { cva } from 'class-variance-authority'
import { useMemo } from 'react'
import { Link } from 'react-router'
import { TuningRow } from '../../tuningsUtils'
import { useTranslation } from 'react-i18next'

const { setInitialData } = useEditTuningsStore.getState()

export type ActionCellProps = {
  row: TuningRow
  saveSpaceForResetButton: boolean
  onToggleChange: (enabled: boolean) => Promise<void>
  onResetClick: () => void
}

const iconButton = cva('icon-md', {
  variants: {
    disabled: {
      true: 'text-functional-disable-text',
      false: 'cursor-pointer text-functional-text',
    },
  },
})

const computeEditInitialData = (row: TuningRow): EditTuningsInitialData => {
  if (row.isModified) {
    return {
      specName: row.name,
      value: row.value,
      hosts: row.hosts.map((host) => host.name),
    }
  }
  return {
    specName: row.name,
  }
}

export const ActionCell = (props: ActionCellProps) => {
  const { row, saveSpaceForResetButton, onToggleChange, onResetClick } = props

  const {
    isModified,
    status: { isUpdating },
  } = row

  const { t } = useTranslation()

  const toggleHoverContent = useMemo<CubeTooltipInformation | undefined>(() => {
    if (isModified) {
      return undefined
    }
    return {
      message: t('maintenance.tunings.disableSwitch.tooltip'),
    }
  }, [isModified, t])

  const renderEditButton = () => {
    const iconElement = (
      <MonochromeEdit className={iconButton({ disabled: isUpdating })} />
    )

    if (isUpdating) {
      return iconElement
    }

    const onEditClick = (): void => {
      setInitialData(computeEditInitialData(row))
    }

    return (
      <Link
        to={CosRoutesEnum.MAINTENANCE_TUNINGS_EDIT_PAGE}
        onClick={onEditClick}
      >
        {iconElement}
      </Link>
    )
  }

  const renderResetButton = () => {
    if (isModified) {
      return (
        <IconActionButton
          Icon={MonochromeArrowRotateLeft01}
          hoverMessage={t('maintenance.tunings.disableReset.tooltip')}
          disabled={isUpdating}
          onClick={onResetClick}
        />
      )
    }

    if (saveSpaceForResetButton) {
      return <span className="icon-md" />
    }

    return undefined
  }

  return (
    <div className="flex items-center justify-end gap-x-4">
      <CubeTooltip hoverContent={toggleHoverContent}>
        {/* Wrap the toggle with a <span> because the hover event doesn't work
        when the toggle is disabled, but we still need it for the tooltip. */}
        <span>
          <CubeToggle
            aria-label={t('maintenance.tunings.enabled')}
            checked={row.enabled}
            disabled={!isModified || isUpdating}
            onCheckedChange={onToggleChange}
          />
        </span>
      </CubeTooltip>
      {renderEditButton()}
      {renderResetButton()}
    </div>
  )
}
