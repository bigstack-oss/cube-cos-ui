import { useContext } from 'react'
import { useTranslation } from 'react-i18next'
import { Node, NodesApiGetNodesRequest } from '@cube-frontend/api'
import { CubeDropdown } from '@bigstack-oss/cube-ui'
import { nodesApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { useCosGetRequest } from '@cube-frontend/web-app/hooks/useCosRequest/useCosGetRequest'

type HostDropdownProps = {
  selectedHosts: string[]
  onItemClick: (node: Node) => void
  onAllCheckChange: (nodes: Node[]) => void
}

export const HostDropdown = (props: HostDropdownProps) => {
  const {
    selectedHosts,
    onItemClick,
    onAllCheckChange: onAllCheckChangeProp,
  } = props

  const { t } = useTranslation()

  const { dataCenter } = useContext(DataCenterContext)

  const { isLoading, data: getNodesData } = useCosGetRequest(
    nodesApi.getNodes,
    (): NodesApiGetNodesRequest => ({
      dataCenter: dataCenter!.name,
    }),
  )

  const { nodes = [] } = getNodesData ?? {}

  const onAllCheckChange = (checked: boolean): void => {
    if (!getNodesData) {
      return
    }
    if (checked) {
      onAllCheckChangeProp(getNodesData.nodes)
    } else {
      onAllCheckChangeProp([])
    }
  }

  const onClearSelection = (): void => {
    onAllCheckChangeProp([])
  }

  return (
    <CubeDropdown
      size="sm"
      type="checkbox"
      variant="withFilter"
      isLoading={isLoading}
      skeletonClassName="w-36"
      selectedItems={selectedHosts}
      onAllCheckChange={onAllCheckChange}
      onClearSelection={onClearSelection}
    >
      <CubeDropdown.Trigger
        className="w-36"
        placeholder={t('maintenance.tunings.hosts')}
      >
        {selectedHosts.length ? t('maintenance.tunings.hosts') : undefined}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {nodes.map((node) => (
          <CubeDropdown.Item
            key={node.hostname}
            item={node.hostname}
            onClick={() => onItemClick(node)}
          >
            {node.hostname}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}
