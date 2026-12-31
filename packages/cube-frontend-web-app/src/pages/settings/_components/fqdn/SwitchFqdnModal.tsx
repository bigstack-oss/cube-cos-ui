import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FqdnStatus } from '@cube-frontend/api'
import { CubeInput } from '@bigstack-oss/cube-ui'
import { CosModal } from '@cube-frontend/ui-library'
import { isValidFqdn, normalizeFqdn, suggestFqdn } from './fqdnUtils'

export type SwitchFqdnMode = 'set' | 'reset'

export type SwitchFqdnModalProps = {
  mode: SwitchFqdnMode | undefined
  status: FqdnStatus
  onCloseClick: () => void
  /**
   * `target`: the FQDN to set, or '' to go back to the control VIP.
   */
  onConfirm: (target: string) => void
}

export const SwitchFqdnModal = (props: SwitchFqdnModalProps) => {
  const { mode, status, onCloseClick, onConfirm } = props

  const { t } = useTranslation()

  const [fqdn, setFqdn] = useState('')

  useEffect(() => {
    if (mode === 'set') {
      setFqdn(status.fqdn || suggestFqdn(status.certificate))
    }
    // Fill the name in only when the modal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  const isSet = mode === 'set'
  const target = isSet ? normalizeFqdn(fqdn) : ''
  const isTargetValid = isValidFqdn(target)

  const notices = isSet
    ? [
        t('settings.fqdn.setModal.dns'),
        t('settings.fqdn.switchModal.sso'),
        t('settings.fqdn.switchModal.session'),
        t('settings.fqdn.switchModal.duration'),
      ]
    : [
        t('settings.fqdn.resetModal.vip'),
        t('settings.fqdn.switchModal.sso'),
        t('settings.fqdn.switchModal.session'),
        t('settings.fqdn.switchModal.duration'),
      ]

  return (
    <CosModal
      isOpen={!!mode}
      title={
        isSet
          ? t('settings.fqdn.setModal.title')
          : t('settings.fqdn.resetModal.title')
      }
      actionText={
        isSet
          ? t('settings.fqdn.setModal.confirm')
          : t('settings.fqdn.resetModal.confirm')
      }
      actionButtonProps={{ disabled: isSet && !isTargetValid }}
      onActionClick={() => onConfirm(target)}
      onCloseClick={onCloseClick}
    >
      <div className="flex flex-col gap-y-5">
        {isSet && (
          <CubeInput
            label={t('settings.fqdn.setModal.fqdn')}
            placeholder="cos.example.com"
            value={fqdn}
            onChange={(e) => setFqdn(e.target.value)}
            errorMessage={
              target && !isTargetValid
                ? t('settings.fqdn.setModal.invalid')
                : undefined
            }
          />
        )}
        <ul className="primary-body2 flex list-disc flex-col gap-y-2 pl-5 text-functional-text">
          {notices.map((notice) => (
            <li key={notice}>{notice}</li>
          ))}
        </ul>
      </div>
    </CosModal>
  )
}
