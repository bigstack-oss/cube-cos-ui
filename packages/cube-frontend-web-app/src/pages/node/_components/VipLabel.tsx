import { useTranslation } from 'react-i18next'
import { CubeIconText } from '@bigstack-oss/cube-ui'

export const VipLabel = () => {
  const { t } = useTranslation()

  return <CubeIconText type="secondary">{t('nodes.vip')}</CubeIconText>
}
