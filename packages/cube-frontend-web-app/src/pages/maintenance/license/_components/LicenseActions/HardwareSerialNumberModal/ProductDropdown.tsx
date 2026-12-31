import { GetNodesProductsEnum } from '@cube-frontend/api'
import { CubeDropdown } from '@bigstack-oss/cube-ui'

export type ProductDropdownProps = {
  selectedProduct: GetNodesProductsEnum | undefined
  handleProductSelect: (products: GetNodesProductsEnum) => void
}

export const ProductDropdown = (props: ProductDropdownProps) => {
  const { selectedProduct, handleProductSelect } = props

  return (
    <CubeDropdown type="radio" selectedItems={[selectedProduct]}>
      <CubeDropdown.Trigger placeholder="Product">
        {selectedProduct ? `${selectedProduct}` : 'Select a Product'}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {Object.values(GetNodesProductsEnum).map((product) => (
          <CubeDropdown.Item
            key={product}
            item={product}
            onClick={() => handleProductSelect(product)}
          >
            {product}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
