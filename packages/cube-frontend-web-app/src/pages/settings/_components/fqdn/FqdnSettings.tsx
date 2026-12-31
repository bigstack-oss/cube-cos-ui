import { useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  FQDNApiGetFqdnRequest,
  FqdnCertificate,
  FqdnStatus,
} from '@cube-frontend/api'
import {
  CubeButton,
  CubeLoadingSpinner,
  CubeStroke,
  CubeInlineNotification,
} from '@bigstack-oss/cube-ui'
import { CosGeneralPanel } from '@cube-frontend/ui-library'
import { fqdnApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { useCosGetRequest } from '@cube-frontend/web-app/hooks/useCosRequest/useCosGetRequest'
import { usePolling } from '@cube-frontend/web-app/hooks/usePolling'
import { parseErrorMessage } from '@cube-frontend/web-app/utils/errorMessage'
import { FqdnNodeTable } from './FqdnNodeTable'
import { FqdnOverview } from './FqdnOverview'
import { FqdnSwitchProgress } from './FqdnSwitchProgress'
import { isForbidden } from './fqdnUtils'
import { InstallCertificateModal } from './InstallCertificateModal'
import { SwitchFqdnModal, SwitchFqdnMode } from './SwitchFqdnModal'
import { useFqdnSwitch } from './useFqdnSwitch'
import { useRefreshAfterSwitch } from './useRefreshAfterSwitch'

const STATUS_POLLING_INTERVAL = 5 * 1000

export const FqdnSettings = () => {
  const { t } = useTranslation()

  const { dataCenter } = useContext(DataCenterContext)

  const {
    data,
    errorState,
    getResource: getStatus,
  } = useCosGetRequest(
    fqdnApi.getFqdn,
    (): FQDNApiGetFqdnRequest => ({ dataCenter: dataCenter!.name }),
  )

  // A failed poll clears `data`; keep showing the last status meanwhile.
  const [status, setStatus] = useState<FqdnStatus>()
  useEffect(() => {
    if (data) setStatus(data)
  }, [data])

  const { state: switchState, startSwitch, dismiss } = useFqdnSwitch(status)

  const isSwitching = switchState.phase === 'switching'
  const { startPolling, stopPolling } = usePolling(
    getStatus,
    STATUS_POLLING_INTERVAL,
  )
  useEffect(() => {
    if (isSwitching) {
      startPolling()
    } else {
      stopPolling()
    }
  }, [isSwitching, startPolling, stopPolling])

  useRefreshAfterSwitch(switchState.phase, getStatus)

  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false)
  const [installedCertificate, setInstalledCertificate] =
    useState<FqdnCertificate>()
  const [switchMode, setSwitchMode] = useState<SwitchFqdnMode>()

  // Only cluster admins may read it; the section stays hidden for anyone else.
  if (!status && isForbidden(errorState?.native)) {
    return null
  }

  const onInstalled = (certificate: FqdnCertificate) => {
    setIsInstallModalOpen(false)
    setInstalledCertificate(certificate)
    getStatus().catch(() => undefined)
  }

  const onSwitchConfirm = (target: string) => {
    setSwitchMode(undefined)
    setInstalledCertificate(undefined)
    startSwitch(target)
  }

  const renderActions = () => (
    <>
      <CubeButton
        type="secondary"
        size="sm"
        disabled={!status || isSwitching}
        onClick={() => setIsInstallModalOpen(true)}
      >
        {t('settings.fqdn.installCertificate')}
      </CubeButton>
      <CubeButton
        type="secondary"
        size="sm"
        disabled={!status?.certificate || isSwitching}
        onClick={() => setSwitchMode('set')}
      >
        {t('settings.fqdn.setFqdn')}
      </CubeButton>
      <CubeButton
        type="secondary"
        size="sm"
        disabled={!status?.fqdn || isSwitching}
        onClick={() => setSwitchMode('reset')}
      >
        {t('settings.fqdn.reset')}
      </CubeButton>
    </>
  )

  const renderContent = () => {
    if (status) {
      return (
        <>
          <FqdnOverview status={status} />
          <FqdnNodeTable nodes={status.nodes} />
        </>
      )
    }
    if (errorState) {
      return (
        <CubeInlineNotification type="error" isClosable={false}>
          {parseErrorMessage(errorState) ?? ''}
        </CubeInlineNotification>
      )
    }
    return <CubeLoadingSpinner variant="dot45" />
  }

  return (
    <CosGeneralPanel
      topic={t('settings.fqdn.title')}
      rightSlot={renderActions()}
    >
      <div className="flex flex-col gap-y-6">
        <CubeStroke type="dot" />
        <p className="primary-body4 text-functional-text-light">
          {t('settings.fqdn.description')}
        </p>
        {installedCertificate && (
          <CubeInlineNotification
            type="positive"
            title={t('settings.fqdn.installed')}
            onClose={() => setInstalledCertificate(undefined)}
          >
            {installedCertificate.subject}
          </CubeInlineNotification>
        )}
        <FqdnSwitchProgress
          state={switchState}
          status={status}
          onDismiss={dismiss}
        />
        {renderContent()}
      </div>
      <InstallCertificateModal
        isOpen={isInstallModalOpen}
        onCloseClick={() => setIsInstallModalOpen(false)}
        onInstalled={onInstalled}
      />
      {status && (
        <SwitchFqdnModal
          mode={switchMode}
          status={status}
          onCloseClick={() => setSwitchMode(undefined)}
          onConfirm={onSwitchConfirm}
        />
      )}
    </CosGeneralPanel>
  )
}
