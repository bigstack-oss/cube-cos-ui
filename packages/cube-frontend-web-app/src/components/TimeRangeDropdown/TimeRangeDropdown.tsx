import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { TimeRange, useTimeRangeLabels } from './timeRangeUtils'

export type TimeRangeDropdownProps<T extends readonly TimeRange[]> = {
  disabled?: boolean
  timeRanges: T
  selectedItem: T[number]
  onChange: (timeRange: T[number]) => void
}

export const TimeRangeDropdown = <T extends readonly TimeRange[]>(
  props: TimeRangeDropdownProps<T>,
) => {
  const { disabled, timeRanges, selectedItem, onChange } = props

  const timeRangeLabels = useTimeRangeLabels()

  return (
    <CubeDropdown
      type="radio"
      selectedItems={[selectedItem]}
      disabled={disabled}
    >
      <CubeDropdown.Trigger>
        {timeRangeLabels[selectedItem]}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {timeRanges.map((timeRange) => (
          <CubeDropdown.Item
            key={timeRange}
            item={timeRange}
            onClick={() => onChange(timeRange)}
          >
            {timeRangeLabels[timeRange]}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
