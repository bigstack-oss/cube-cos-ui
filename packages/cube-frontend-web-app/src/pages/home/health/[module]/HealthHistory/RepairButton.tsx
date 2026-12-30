import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { ModuleMetadata } from '@cube-frontend/web-app/hooks/useServices/useServices'

export type RepairButtonProps = {
  module: ModuleMetadata | undefined
  isRepairable: boolean
  isFixing: boolean
  onRepairClick: () => Promise<void>
}

export const RepairButton = (props: RepairButtonProps) => {
  const { module, isRepairable, isFixing, onRepairClick } = props

  const { t } = useTranslation()

  if (!isRepairable) return null

  return (
    <CubeButton loading={isFixing} disabled={!module} onClick={onRepairClick}>
      {t('home.health.repair')}
    </CubeButton>
  )
}
