import { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { FqdnStatus } from '@cube-frontend/api'
import { CubeHyperlink, CubeIconText } from '@bigstack-oss/cube-ui'
import { formatLicenseDate } from '@cube-frontend/web-app/utils/date'
import {
  getCertificateExpiryStatus,
  getDnsNames,
  toWebUiUrl,
} from './fqdnUtils'

export type FqdnOverviewProps = {
  status: FqdnStatus
}

export const FqdnOverview = (props: FqdnOverviewProps) => {
  const { status } = props

  const { t } = useTranslation()

  const { certificate } = status

  const renderServedOn = () => {
    if (!status.fqdn) {
      return t('settings.fqdn.controlVip', { host: status.publicHost })
    }
    const url = toWebUiUrl(status.fqdn)
    return (
      <CubeHyperlink variant="text-inline" href={url}>
        {url}
      </CubeHyperlink>
    )
  }

  const renderExpiry = () => {
    if (!certificate) return null
    const expiryStatus = getCertificateExpiryStatus(certificate.notAfter)
    if (expiryStatus === 'expired') {
      return (
        <CubeIconText type="error">
          {t('settings.fqdn.certificate.expired')}
        </CubeIconText>
      )
    }
    if (expiryStatus === 'expiring') {
      return (
        <CubeIconText type="warning">
          {t('settings.fqdn.certificate.expiring')}
        </CubeIconText>
      )
    }
    return null
  }

  const rows: { label: string; value: ReactNode }[] = [
    { label: t('settings.fqdn.servedOn'), value: renderServedOn() },
  ]
  if (certificate) {
    rows.push(
      {
        label: t('settings.fqdn.certificate.subject'),
        value: certificate.subject,
      },
      {
        label: t('settings.fqdn.certificate.dnsNames'),
        value: getDnsNames(certificate).join(', '),
      },
      {
        label: t('settings.fqdn.certificate.issuer'),
        value: certificate.issuer,
      },
      {
        label: t('settings.fqdn.certificate.validity'),
        value: (
          <span className="flex items-center gap-x-2">
            {t('settings.fqdn.certificate.validityPeriod', {
              from: formatLicenseDate(certificate.notBefore, {
                includeTime: true,
              }),
              to: formatLicenseDate(certificate.notAfter, {
                includeTime: true,
              }),
            })}
            {renderExpiry()}
          </span>
        ),
      },
      {
        label: t('settings.fqdn.certificate.fingerprint'),
        value: <span className="break-all">{certificate.fingerprint}</span>,
      },
    )
  } else {
    rows.push({
      label: t('settings.fqdn.certificate'),
      value: t('settings.fqdn.certificate.none'),
    })
  }

  return (
    <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2">
      {rows.map((row) => (
        <div key={row.label} className="contents">
          <dt className="primary-body4 text-functional-text-light">
            {row.label}
          </dt>
          <dd className="primary-body2 text-functional-text">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
