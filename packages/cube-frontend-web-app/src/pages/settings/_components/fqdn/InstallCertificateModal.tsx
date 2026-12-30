import { ChangeEvent, useContext, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FqdnCertificate } from '@cube-frontend/api'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { CosInlineNotification, CosModal } from '@cube-frontend/ui-library'
import { fqdnApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { parseErrorMessage } from '@cube-frontend/web-app/utils/errorMessage'

type PemField = 'certificate' | 'privateKey' | 'caCertificate'

const PEM_FIELDS: PemField[] = ['certificate', 'privateKey', 'caCertificate']

type PemFiles = Partial<Record<PemField, File>>

export type InstallCertificateModalProps = {
  isOpen: boolean
  onCloseClick: () => void
  onInstalled: (certificate: FqdnCertificate) => void
}

export const InstallCertificateModal = (
  props: InstallCertificateModalProps,
) => {
  const { isOpen, onCloseClick, onInstalled } = props

  const { t } = useTranslation()

  const { dataCenter } = useContext(DataCenterContext)

  const [files, setFiles] = useState<PemFiles>({})
  const [errorMessage, setErrorMessage] = useState<string>()
  const [isInstalling, setIsInstalling] = useState(false)

  const inputRefs = useRef<Partial<Record<PemField, HTMLInputElement | null>>>(
    {},
  )

  const fieldLabels: Record<PemField, string> = {
    certificate: t('settings.fqdn.installModal.certificate'),
    privateKey: t('settings.fqdn.installModal.privateKey'),
    caCertificate: t('settings.fqdn.installModal.caCertificate'),
  }

  const close = () => {
    // The X, the backdrop and Esc all end here, and the install goes on.
    if (isInstalling) return
    setFiles({})
    setErrorMessage(undefined)
    onCloseClick()
  }

  const onFileChange =
    (field: PemField) => (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      setFiles((prev) => ({ ...prev, [field]: file }))
      setErrorMessage(undefined)
      // Choosing the same file again fires the change event again.
      e.target.value = ''
    }

  const install = async () => {
    const { certificate, privateKey, caCertificate } = files
    if (!certificate || !privateKey || !caCertificate) return

    setIsInstalling(true)
    setErrorMessage(undefined)
    try {
      // The files are read only now, and go to cube-cos-api in the request body.
      const response = await fqdnApi.installFqdnCertificate({
        dataCenter: dataCenter!.name,
        installFqdnCertificateRequest: {
          certificate: await certificate.text(),
          privateKey: await privateKey.text(),
          caCertificate: await caCertificate.text(),
        },
      })
      setFiles({})
      onInstalled(response.data.data)
    } catch (error) {
      setErrorMessage(parseErrorMessage(error) ?? '')
    } finally {
      setIsInstalling(false)
    }
  }

  const hasEveryFile = PEM_FIELDS.every((field) => files[field])

  return (
    <CosModal
      isOpen={isOpen}
      title={t('settings.fqdn.installModal.title')}
      actionText={t('settings.fqdn.installModal.install')}
      actionButtonProps={{ loading: isInstalling, disabled: !hasEveryFile }}
      cancelButtonProps={{ disabled: isInstalling }}
      onActionClick={install}
      onCloseClick={close}
    >
      <div className="flex flex-col gap-y-5">
        <p className="primary-body2 text-functional-text">
          {t('settings.fqdn.installModal.message')}
        </p>
        {PEM_FIELDS.map((field) => (
          <div key={field} className="flex flex-col gap-y-2">
            <span className="primary-body4 text-functional-text-light">
              {fieldLabels[field]}
            </span>
            <div className="flex items-center gap-x-3">
              <CubeButton
                type="secondary"
                size="sm"
                disabled={isInstalling}
                onClick={() => inputRefs.current[field]?.click()}
              >
                {t('settings.fqdn.installModal.chooseFile')}
              </CubeButton>
              <span className="primary-body2 truncate text-functional-text">
                {files[field]?.name ?? t('settings.fqdn.installModal.noFile')}
              </span>
              <input
                ref={(element) => {
                  inputRefs.current[field] = element
                }}
                type="file"
                className="hidden"
                onChange={onFileChange(field)}
              />
            </div>
          </div>
        ))}
        <p className="primary-body4 text-functional-text-light">
          {t('settings.fqdn.installModal.pemOnly')}
        </p>
        {errorMessage && (
          <CosInlineNotification type="error" isClosable={false}>
            {errorMessage}
          </CosInlineNotification>
        )}
      </div>
    </CosModal>
  )
}
