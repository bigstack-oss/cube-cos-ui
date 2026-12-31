import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { upperFirst } from 'lodash'
import { NodeRole } from '@cube-frontend/api'
import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { DataCenterContext } from '../context/DataCenterContext'

export type RoleFilterProps = {
  selectedRoles: NodeRole[]
  handleRolesSelect: (roles: NodeRole[]) => void
}

/**
 * This component has a dependency on the data center.
 * Do not use it outside of `<Content>`.
 */
export const RoleFilter = (props: RoleFilterProps) => {
  const { selectedRoles, handleRolesSelect } = props

  const { t } = useTranslation()

  const { dataCenter } = useContext(DataCenterContext)

  const allRoles = dataCenter!.registeredRoles

  const onAllCheckChange = (checked: boolean) => {
    handleRolesSelect(checked ? allRoles : [])
  }

  const onClearSelection = () => {
    handleRolesSelect([])
  }

  const onRoleClick = (role: NodeRole): void => {
    const nextRoles = selectedRoles.includes(role)
      ? selectedRoles.filter((selectedRole) => selectedRole !== role)
      : [...selectedRoles, role]

    handleRolesSelect(nextRoles)
  }

  return (
    <CubeDropdown
      size="sm"
      type="checkbox"
      variant="withFilter"
      selectedItems={selectedRoles}
      onAllCheckChange={onAllCheckChange}
      onClearSelection={onClearSelection}
    >
      <CubeDropdown.Trigger placeholder={t('nodes.roles')}>
        {selectedRoles.length ? t('nodes.roles') : undefined}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {allRoles.map((role) => (
          <CubeDropdown.Item
            key={role}
            item={role}
            onClick={() => onRoleClick(role)}
          >
            {upperFirst(t(`common.node.roles.${role}`))}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
