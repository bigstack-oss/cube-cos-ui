import { CubeIconFrame } from '@bigstack-oss/cube-ui'
import { MonochromeX } from '@bigstack-oss/cube-ui/icons'
import { CosSearchBarFilter } from '@cube-frontend/ui-library'
import { RoleFilter } from '@cube-frontend/web-app/components/RoleFilter'
import { NodeRole } from '@cube-frontend/api'

export type NodeFiltersProps = {
  keyword: string
  handleKeywordChange: (value: string) => void
  handleKeywordClear: () => void
  roles: NodeRole[]
  handleRolesSelect: (roles: NodeRole[]) => void
}

export const NodeFilters = (props: NodeFiltersProps) => {
  const {
    keyword,
    handleKeywordChange,
    handleKeywordClear,
    roles,
    handleRolesSelect,
  } = props

  const handleClearAllFilter = () => {
    handleRolesSelect([])
    handleKeywordClear()
  }

  const showClearAllFilter = !!keyword || roles.length > 0

  return (
    <div className="flex items-center gap-x-3">
      <div className="flex items-center gap-x-2">
        <CosSearchBarFilter
          className="w-[320px]"
          value={keyword}
          onChange={(e) => handleKeywordChange(e.target.value)}
          onInputClear={handleKeywordClear}
        />
        <RoleFilter
          selectedRoles={roles}
          handleRolesSelect={handleRolesSelect}
        />
      </div>
      {showClearAllFilter && (
        <>
          <div className="w-px self-stretch bg-functional-border-divider" />
          <CubeIconFrame
            className="cursor-pointer"
            size="md"
            onClick={handleClearAllFilter}
          >
            <MonochromeX className="icon-md-sm text-functional-text-light" />
          </CubeIconFrame>
        </>
      )}
    </div>
  )
}
