import { useEffect, useState } from 'react'
import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { FilterOptions } from './useEventsChartQuery'

type FilterDropdownProps<Key extends keyof FilterOptions> = {
  isLoading: boolean
  filterKey: Key
  filterLabel: string
  options: FilterOptions[Key]
  selectedValue: FilterOptions[Key] | undefined
  onFieldChange: (key: Key, value: string) => void
  onFieldAllSelect: (key: Key, options: FilterOptions[Key]) => void
}

export const FilterDropdown = <Key extends keyof FilterOptions>(
  props: FilterDropdownProps<Key>,
) => {
  const {
    isLoading,
    filterKey,
    filterLabel,
    options,
    selectedValue,
    onFieldChange,
    onFieldAllSelect,
  } = props

  const [selectedItems, setSelectedItems] = useState<FilterOptions[Key]>(
    selectedValue || ([] as string[]),
  )

  useEffect(() => {
    if (selectedValue) setSelectedItems(selectedValue)
  }, [selectedValue])

  const handleItemClick = (selectedItem: string) => {
    onFieldChange(filterKey, selectedItem)
  }

  const handleAllClick = () => {
    onFieldAllSelect(filterKey, options)
  }

  const renderOptions = () => {
    return options.map((option) => {
      return (
        <CubeDropdown.Item
          key={option}
          item={option}
          onClick={() => handleItemClick(option)}
        >
          {option}
        </CubeDropdown.Item>
      )
    })
  }

  return (
    <CubeDropdown
      size="sm"
      type="checkbox"
      selectedItems={selectedItems}
      onAllCheckChange={handleAllClick}
      disabled={false}
      isLoading={isLoading}
    >
      <CubeDropdown.Trigger placeholder={filterLabel}>
        {selectedValue?.length ? filterLabel : undefined}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>{renderOptions()}</CubeDropdown.Menu>
    </CubeDropdown>
  )
}
