import { CubeCheckbox } from '@bigstack-oss/cube-ui'
import { upperFirst } from 'lodash'

type AttributeCheckboxGroupProps<T extends string> = {
  selectAllLabel: string
  isAllChecked: boolean | null
  attributeOptions: { label: string; value: T }[]
  selectedAttributes: T[]
  onAttributesChange: (attribute: T) => void
  onAllAttributesChange: () => void
}

export const AttributeCheckboxGroup = <T extends string>(
  props: AttributeCheckboxGroupProps<T>,
) => {
  const {
    selectAllLabel,
    isAllChecked,
    attributeOptions: attributes,
    selectedAttributes,
    onAttributesChange,
    onAllAttributesChange,
  } = props

  return (
    <div className="flex flex-col gap-y-6">
      <CubeCheckbox
        label={selectAllLabel}
        checked={isAllChecked}
        onChange={onAllAttributesChange}
      />
      <CubeCheckbox.Grid direction="wrap" className="col-span-3">
        {attributes.map((attribute) => (
          <CubeCheckbox
            key={attribute.value}
            label={upperFirst(attribute.label)}
            checked={selectedAttributes.includes(attribute.value)}
            onChange={() => onAttributesChange(attribute.value)}
          />
        ))}
      </CubeCheckbox.Grid>
    </div>
  )
}
