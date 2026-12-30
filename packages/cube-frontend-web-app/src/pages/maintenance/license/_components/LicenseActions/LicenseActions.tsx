import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import {
  MonochromeCheckmark,
  MonochromeWarningFilled,
  MonochromeUpload,
} from '@bigstack-oss/cube-ui/icons'
import { HardwareSerialNumberModal } from './HardwareSerialNumberModal/HardwareSerialNumberModal'
import { ImportLicenseModal } from './ImportLicenseModal/ImportLicenseModal'
import { useImportLicense } from './useImportLicense'

export type LicenseActionsProps = {
  onImportLicenseSuccess: () => void
}

export const LicenseActions = (props: LicenseActionsProps) => {
  const { onImportLicenseSuccess } = props

  const { t } = useTranslation()

  const [isHardwareSerialModalOpen, setIsHardwareSerialModalOpen] =
    useState(false)

  const {
    isVerifyingLicenseFile,
    isUploadingLicense,
    licenseVerifyInfo,
    showImportSuccessText,

    fileInputRef: licenseFileInputRef,
    handleFileChange,

    verifyLicenseErrorState,
    importLicenseErrorState,

    handleImportLicenseButtonClick,
    handleImportLicense,
    closeImportLicenseModal,
  } = useImportLicense({ onImportLicenseSuccess })

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-4">
          <CubeButton
            usage="icon-left"
            type="secondary"
            Icon={MonochromeUpload}
            loading={isVerifyingLicenseFile}
            onClick={handleImportLicenseButtonClick}
          >
            {t('maintenance.license.importLicense')}
          </CubeButton>
          {showImportSuccessText && (
            <div className="flex items-center gap-x-2 text-status-positive-text">
              <MonochromeCheckmark className="icon-lg" />
              <span className="primary-body3">
                {t('maintenance.license.importLicenseSuccessfully')}
              </span>
            </div>
          )}
          <input
            ref={licenseFileInputRef}
            type="file"
            className="hidden"
            accept=".license"
            onChange={handleFileChange}
          />
          {(verifyLicenseErrorState || importLicenseErrorState) && (
            <div className="flex gap-x-2">
              <MonochromeWarningFilled className="icon-md-sm text-status-negative" />
              <span className="primary-body4 text-functional-text">
                {t('maintenance.license.invalidFiles')}
              </span>
            </div>
          )}
        </div>
        <CubeButton onClick={() => setIsHardwareSerialModalOpen(true)}>
          {t('maintenance.license.getHardwareSerials')}
        </CubeButton>
      </div>
      <HardwareSerialNumberModal
        isOpen={isHardwareSerialModalOpen}
        onCloseClick={() => setIsHardwareSerialModalOpen(false)}
      />
      {licenseVerifyInfo && (
        <ImportLicenseModal
          licenseVerifyInfo={licenseVerifyInfo}
          actionButtonLoading={isUploadingLicense}
          onActionClick={handleImportLicense}
          onCloseClick={closeImportLicenseModal}
        />
      )}
    </>
  )
}
