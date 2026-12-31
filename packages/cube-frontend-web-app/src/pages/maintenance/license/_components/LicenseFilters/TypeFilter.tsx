import { useTranslation } from 'react-i18next'
import { GetLicensesTypesEnum } from '@cube-frontend/api'
import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { useLicenseTypeTranslations as useLicenseTypeTranslations } from '../useLicenseTypeTranslations'

const licenseTypes = Object.values(GetLicensesTypesEnum)

export type TypeFilterProps = {
  selectedLicenseTypes: GetLicensesTypesEnum[]
  handleLicenseTypesSelect: (types: GetLicensesTypesEnum[]) => void
  handleClearLicenseTypesClick: () => void
}

export const TypeFilter = (props: TypeFilterProps) => {
  const {
    selectedLicenseTypes,
    handleLicenseTypesSelect,
    handleClearLicenseTypesClick,
  } = props

  const { t } = useTranslation()
  const licenseTranslations = useLicenseTypeTranslations()

  const handleSelectAllLicenseTypes = (checked: boolean) => {
    if (checked) {
      handleLicenseTypesSelect(licenseTypes)
    } else {
      handleLicenseTypesSelect([])
    }
  }

  const handleLicenseTypeClick = (licenseType: GetLicensesTypesEnum) => {
    const licenseTypeSet = new Set(selectedLicenseTypes)

    if (licenseTypeSet.has(licenseType)) {
      handleLicenseTypesSelect(
        selectedLicenseTypes.filter((l) => l !== licenseType),
      )
    } else {
      handleLicenseTypesSelect([...selectedLicenseTypes, licenseType])
    }
  }

  return (
    <CubeDropdown
      size="sm"
      type="checkbox"
      variant="withFilter"
      selectedItems={selectedLicenseTypes}
      onAllCheckChange={handleSelectAllLicenseTypes}
      onClearSelection={handleClearLicenseTypesClick}
    >
      <CubeDropdown.Trigger placeholder={t('maintenance.license.types')}>
        {selectedLicenseTypes.length > 0
          ? t('maintenance.license.types')
          : undefined}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {licenseTypes.map((licenseType) => (
          <CubeDropdown.Item
            key={licenseType}
            item={licenseType}
            onClick={() => handleLicenseTypeClick(licenseType)}
          >
            {licenseTranslations[licenseType]}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
