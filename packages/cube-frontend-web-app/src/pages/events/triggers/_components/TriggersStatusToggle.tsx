import { useTranslation } from 'react-i18next'
import { CubeToggle } from '@bigstack-oss/cube-ui'
import { TriggerRow } from '../utils'

type TriggersStatusToggleProps = {
  row: TriggerRow
  onChange: (triggerName: string) => Promise<void>
}

export const TriggersStatusToggle = (props: TriggersStatusToggleProps) => {
  const { row, onChange } = props

  const { t } = useTranslation()

  const {
    name,
    response: { types },
    enabled,
    isProcessing,
  } = row

  /**
   * Prevents user interaction with the status toggle when:
   * 1. The trigger has just been created, edited, or deleted
   * 2. Until the trigger's `response` field has been successfully set
   */
  const isDisabled = isProcessing || types.length === 0

  return (
    <CubeToggle
      aria-label={t('events.triggers.status')}
      checked={!!enabled}
      onCheckedChange={() => onChange(name)}
      disabled={isDisabled}
    />
  )
}
