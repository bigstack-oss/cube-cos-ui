import { DeviceType } from '@cube-frontend/api'
import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { DeviceRow } from './nodeDevicesUtils'

type DefinedClassCellProps = {
  row: DeviceRow
  onChange: (type: DeviceType) => void
}

export const DefinedClassCell = (props: DefinedClassCellProps) => {
  const { row, onChange } = props

  const {
    class: definedClass,
    status: { isPromotable, isDemotable },
    isEditing,
    isSaving,
    dataForEdit,
  } = row

  const noOptionsAvailable = !isPromotable && !isDemotable

  if (!isEditing || noOptionsAvailable) return definedClass

  return (
    <CubeDropdown
      size="sm"
      type="radio"
      selectedItems={[dataForEdit.definedClass]}
      disabled={isSaving}
    >
      <CubeDropdown.Trigger>{dataForEdit.definedClass}</CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        <CubeDropdown.Item
          item={DeviceType.Ssd}
          disabled={!isPromotable && row.class !== DeviceType.Ssd}
          onClick={() => onChange(DeviceType.Ssd)}
        >
          {DeviceType.Ssd}
        </CubeDropdown.Item>
        <CubeDropdown.Item
          item={DeviceType.Hdd}
          disabled={!isDemotable && row.class !== DeviceType.Hdd}
          onClick={() => onChange(DeviceType.Hdd)}
        >
          {DeviceType.Hdd}
        </CubeDropdown.Item>
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
