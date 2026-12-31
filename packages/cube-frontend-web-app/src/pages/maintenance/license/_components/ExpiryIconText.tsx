import { useTranslation } from 'react-i18next'
import { CubeIconText } from '@bigstack-oss/cube-ui'
import { getLicenseExpiryStatus } from './utils'

export type ExpiryIconTextProps = {
  expiryDays: number
}

export const ExpiryIconText = (props: ExpiryIconTextProps) => {
  const { expiryDays } = props

  const { t } = useTranslation()

  const expiryStatus = getLicenseExpiryStatus(expiryDays)
  const expiryStatusDisplay = {
    expired: () => (
      <CubeIconText type="error">
        {t('maintenance.license.expired')}
      </CubeIconText>
    ),
    expiring: () => (
      <CubeIconText type="warning">
        {t('maintenance.license.expiring')}
      </CubeIconText>
    ),
    valid: () => null,
  }

  return expiryStatusDisplay[expiryStatus]()
}
