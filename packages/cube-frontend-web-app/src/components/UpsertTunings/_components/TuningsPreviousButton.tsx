import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'

export const TuningsPreviousButton = () => {
  const { t } = useTranslation()

  return (
    <CubeButton
      size="md"
      type="ghost"
      usage="text-only"
      onClick={() => history.back()}
      className="w-fit"
    >
      {t('maintenance.tunings.upsert.previous')}
    </CubeButton>
  )
}
