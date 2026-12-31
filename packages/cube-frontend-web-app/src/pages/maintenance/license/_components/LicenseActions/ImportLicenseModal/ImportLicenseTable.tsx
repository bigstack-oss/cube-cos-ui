import { useTranslation } from 'react-i18next'
import { upperFirst } from 'lodash'
import { VerifyLicenseResponseDataLicense } from '@cube-frontend/api'
import { CubeDetailsTable } from '@bigstack-oss/cube-ui'
import { formatLicenseDate } from '@cube-frontend/web-app/utils/date'
import { useFeatureTranslations } from '../../useFeatureTranslations'
import { useOnlyTranslateNA } from '../../useOnlyTranslateNA'

export type ImportLicenseTableProps = {
  license: VerifyLicenseResponseDataLicense
}

export const ImportLicenseTable = (props: ImportLicenseTableProps) => {
  const { license } = props

  const { t } = useTranslation()

  const featureTranslations = useFeatureTranslations()

  const onlyTranslateNA = useOnlyTranslateNA()

  return (
    <CubeDetailsTable header={license.name || 'Unnamed License'}>
      <CubeDetailsTable.Row title={t('maintenance.license.product')}>
        {license.product.name}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.status')}>
        {upperFirst(license.status.current)}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.feature')}>
        {featureTranslations[license.product.feature]}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.supportPlan')}>
        {onlyTranslateNA(license.supportPlan)}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.issueDate')}>
        {formatLicenseDate(license.issue.date)}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.issuer')}>
        {license.issue.by}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.expireDate')}>
        {formatLicenseDate(license.expiry.date)}
      </CubeDetailsTable.Row>
      <CubeDetailsTable.Row title={t('maintenance.license.hardwareSerials')}>
        {license.issue.hardware}
      </CubeDetailsTable.Row>
    </CubeDetailsTable>
  )
}
