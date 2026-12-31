import { useTranslation } from 'react-i18next'
import { ListLicenseCurrentStatus } from '@cube-frontend/api'
import { CubeDropdown } from '@bigstack-oss/cube-ui'

const licenseStatuses = Object.values(ListLicenseCurrentStatus)

export type LicenseStatusFilterProps = {
  selectedLicenseStatuses: ListLicenseCurrentStatus[]
  handleLicenseStatusesSelect: (statuses: ListLicenseCurrentStatus[]) => void
  handleClearLicenseStatusesClick: () => void
}

export const LicenseStatusFilter = (props: LicenseStatusFilterProps) => {
  const {
    selectedLicenseStatuses,
    handleLicenseStatusesSelect,
    handleClearLicenseStatusesClick,
  } = props

  const { t } = useTranslation()

  const licenseStatusDisplay: Record<ListLicenseCurrentStatus, string> = {
    expired: t('maintenance.license.status.expired'),
    valid: t('maintenance.license.status.valid'),
  }

  const handleSelectAllLicenseStatuses = (checked: boolean) => {
    if (checked) {
      handleLicenseStatusesSelect(licenseStatuses)
    } else {
      handleLicenseStatusesSelect([])
    }
  }

  const handleLicenseStatusClick = (
    licenseStatus: ListLicenseCurrentStatus,
  ) => {
    const licenseStatusSet = new Set(selectedLicenseStatuses)

    if (licenseStatusSet.has(licenseStatus)) {
      handleLicenseStatusesSelect(
        selectedLicenseStatuses.filter((l) => l !== licenseStatus),
      )
    } else {
      handleLicenseStatusesSelect([...selectedLicenseStatuses, licenseStatus])
    }
  }

  return (
    <CubeDropdown
      size="sm"
      type="checkbox"
      variant="withFilter"
      selectedItems={selectedLicenseStatuses}
      onAllCheckChange={handleSelectAllLicenseStatuses}
      onClearSelection={handleClearLicenseStatusesClick}
    >
      <CubeDropdown.Trigger placeholder={t('maintenance.license.statuses')}>
        {selectedLicenseStatuses.length > 0
          ? t('maintenance.license.statuses')
          : undefined}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {licenseStatuses.map((licenseStatus) => (
          <CubeDropdown.Item
            key={licenseStatus}
            item={licenseStatus}
            onClick={() => handleLicenseStatusClick(licenseStatus)}
          >
            {licenseStatusDisplay[licenseStatus]}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
