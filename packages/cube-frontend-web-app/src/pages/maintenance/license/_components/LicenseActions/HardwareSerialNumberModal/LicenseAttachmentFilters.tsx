import { NodeRole, NodeLicenseCurrentStatus } from '@cube-frontend/api'
import { CubeIconFrame } from '@bigstack-oss/cube-ui'
import { MonochromeX } from '@bigstack-oss/cube-ui/icons'
import { CosSearchBarFilter } from '@cube-frontend/ui-library'
import { RoleFilter } from '@cube-frontend/web-app/components/RoleFilter'
import { NodeLicenseStatusFilter } from './NodeLicenseStatusFilter'

export type LicenseAttachmentFiltersProps = {
  searchKeyword: string
  handleSearchKeywordChange: (value: string) => void
  handleSearchKeywordClear: () => void
  selectedRoles: NodeRole[]
  handleRolesSelect: (licenseTypes: NodeRole[]) => void
  selectedNodeLicenseStatuses: NodeLicenseCurrentStatus[]
  handleNodeLicenseStatusesSelect: (
    licenseStatuses: NodeLicenseCurrentStatus[],
  ) => void
}

export const LicenseAttachmentFilters = (
  props: LicenseAttachmentFiltersProps,
) => {
  const {
    searchKeyword,
    handleSearchKeywordChange,
    handleSearchKeywordClear,
    selectedRoles,
    handleRolesSelect,
    selectedNodeLicenseStatuses,
    handleNodeLicenseStatusesSelect,
  } = props

  const showClearAllFilter =
    !!searchKeyword ||
    selectedRoles.length > 0 ||
    selectedNodeLicenseStatuses.length > 0

  const handleClearRolesClick = () => {
    handleRolesSelect([])
  }

  const handleClearNodeLicenseStatusesClick = () => {
    handleNodeLicenseStatusesSelect([])
  }

  const handleClearAllFilter = () => {
    handleSearchKeywordClear()
    handleClearRolesClick()
    handleClearNodeLicenseStatusesClick()
  }

  return (
    <div className="flex items-center gap-x-3">
      <div className="flex items-center gap-x-2">
        <CosSearchBarFilter
          className="w-[320px]"
          value={searchKeyword}
          onChange={(e) => handleSearchKeywordChange(e.target.value)}
          onInputClear={handleSearchKeywordClear}
        />
        <RoleFilter
          selectedRoles={selectedRoles}
          handleRolesSelect={handleRolesSelect}
        />
        <NodeLicenseStatusFilter
          selectedNodeLicenseStatuses={selectedNodeLicenseStatuses}
          handleNodeLicenseStatusesSelect={handleNodeLicenseStatusesSelect}
          handleClearNodeLicenseStatusesClick={
            handleClearNodeLicenseStatusesClick
          }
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
