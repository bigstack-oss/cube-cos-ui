import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'

export const GotoModelListButton = () => {
  const { t } = useTranslation()

  return (
    <Link to={CosRoutesEnum.INTEGRATIONS_STORAGES_MODELS_PAGE}>
      <CubeButton type="secondary" usage="text-only" size="sm">
        {t('integrations.storages.modelList')}
      </CubeButton>
    </Link>
  )
}
