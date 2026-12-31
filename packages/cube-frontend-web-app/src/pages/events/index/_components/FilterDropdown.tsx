import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { FilterOptions } from './useEventsQuery'
import { useTranslation } from 'react-i18next'

type FilterDropdownProps<Key extends keyof FilterOptions> = {
  isLoading: boolean
  filterKey: Key
  options: FilterOptions[Key]
  selectedValue: string[]
  onFieldChange: <Key extends keyof FilterOptions>(
    key: Key,
    value: string,
  ) => void
  onFieldAllCheckChange: <Key extends keyof FilterOptions>(
    key: Key,
    value: FilterOptions[Key],
  ) => void
  onFieldClear: <Key extends keyof FilterOptions>(key: Key) => void
}

export const FilterDropdown = <Key extends keyof FilterOptions>(
  props: FilterDropdownProps<Key>,
) => {
  const {
    isLoading,
    filterKey,
    options,
    selectedValue,
    onFieldChange,
    onFieldAllCheckChange,
    onFieldClear,
  } = props

  const { t } = useTranslation()

  const filterLabel = t(`events.filter.${filterKey}`) as string

  const onAllCheckChange = (checked: boolean) => {
    if (checked) {
      onFieldAllCheckChange(filterKey, options)
    } else {
      onFieldAllCheckChange(filterKey, [])
    }
  }

  const onClearSelection = () => {
    onFieldClear(filterKey)
  }

  return (
    <CubeDropdown
      size="sm"
      type="checkbox"
      variant="withFilter"
      isLoading={isLoading}
      selectedItems={selectedValue}
      onAllCheckChange={onAllCheckChange}
      onClearSelection={onClearSelection}
    >
      <CubeDropdown.Trigger placeholder={filterLabel}>
        {filterLabel}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {options.map((option) => (
          <CubeDropdown.Item
            key={option}
            item={option}
            onClick={() => onFieldChange(filterKey, option)}
          >
            {option}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
