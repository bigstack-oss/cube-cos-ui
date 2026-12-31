import { useTranslation } from 'react-i18next'
import { FqdnStatus } from '@cube-frontend/api'
import { CubeInlineNotification } from '@bigstack-oss/cube-ui'
import { CosLogConsole } from '@cube-frontend/ui-library'
import {
  FQDN_STATUS_COMMAND,
  getSwitchProgress,
  isSwitchComplete,
  toWebUiUrl,
} from './fqdnUtils'
import { FqdnSwitchState } from './useFqdnSwitch'

export type FqdnSwitchProgressProps = {
  state: FqdnSwitchState
  status: FqdnStatus | undefined
  onDismiss: () => void
}

export const FqdnSwitchProgress = (props: FqdnSwitchProgressProps) => {
  const { state, status, onDismiss } = props

  const { t } = useTranslation()

  if (state.phase === 'idle') return null

  // Back on the VIP, the address to log in at is the VIP the nodes report.
  const host = state.target || status?.publicHost

  if (state.phase === 'switching') {
    const progress = status && getSwitchProgress(status, state.target)
    return (
      <CubeInlineNotification
        type="neutral"
        isClosable={false}
        title={
          state.target
            ? t('settings.fqdn.progress.switching', { host: state.target })
            : t('settings.fqdn.progress.resetting')
        }
      >
        <div className="flex flex-col gap-y-1">
          {progress && (
            <span>
              {t('settings.fqdn.progress.nodes', {
                switched: progress.switched,
                total: progress.total,
              })}
            </span>
          )}
          {progress && isSwitchComplete(progress) && (
            <span>{t('settings.fqdn.progress.cluster')}</span>
          )}
          <span>
            {t('settings.fqdn.progress.hint', { command: FQDN_STATUS_COMMAND })}
          </span>
        </div>
      </CubeInlineNotification>
    )
  }

  if (state.phase === 'switched') {
    return (
      <CubeInlineNotification
        type="positive"
        title={
          state.target
            ? t('settings.fqdn.progress.switched', { host: state.target })
            : t('settings.fqdn.progress.reset')
        }
        link={
          host ? { text: toWebUiUrl(host), href: toWebUiUrl(host) } : undefined
        }
        onClose={onDismiss}
      >
        {t('settings.fqdn.progress.logInAgain')}
      </CubeInlineNotification>
    )
  }

  if (state.phase === 'refused') {
    return (
      <CubeInlineNotification
        type="error"
        title={t('settings.fqdn.progress.refused')}
        onClose={onDismiss}
      >
        {state.message}
      </CubeInlineNotification>
    )
  }

  if (state.phase === 'unrecorded') {
    return (
      <CubeInlineNotification
        type="warning"
        title={t('settings.fqdn.progress.unrecorded')}
        onClose={onDismiss}
      >
        {t('settings.fqdn.progress.unrecordedHint', {
          command: FQDN_STATUS_COMMAND,
        })}
      </CubeInlineNotification>
    )
  }

  return (
    <CubeInlineNotification
      type="error"
      title={t('settings.fqdn.progress.failed')}
      onClose={onDismiss}
    >
      <div className="flex flex-col gap-y-2">
        <span>{state.message}</span>
        {state.output && <CosLogConsole>{state.output}</CosLogConsole>}
      </div>
    </CubeInlineNotification>
  )
}
