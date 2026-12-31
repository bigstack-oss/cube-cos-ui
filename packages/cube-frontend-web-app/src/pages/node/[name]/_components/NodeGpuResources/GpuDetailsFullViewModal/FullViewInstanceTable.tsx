import {
  GPUResourceType,
  ListNodeGPUCardsResponseDataInnerAttachedInstancesInner,
} from '@cube-frontend/api'
import {
  CubePagination,
  ItemsPerPage,
  DEFAULT_ITEMS_PER_PAGE,
} from '@bigstack-oss/cube-ui'
import { GetCosBasicTable, CosTableRow } from '@cube-frontend/ui-library'
import { toReadableUsedSize } from '@cube-frontend/web-app/utils/byte'
import { useMemo, useState } from 'react'
import { getItemsInView } from './utils'
import { useTranslation } from 'react-i18next'
import { GpuConsoleLink } from '../GpuConsoleLink'
import { InstanceHistoryLinks } from '../InstanceHistoryLinks'
import { UnmeasurableValue } from '../UnmeasurableValue'
import { isInstanceProfileAliasSupported } from '../utils'

type InstanceTableRow = CosTableRow &
  ListNodeGPUCardsResponseDataInnerAttachedInstancesInner

const InstanceTable = GetCosBasicTable<InstanceTableRow>()

type FullViewInstanceTableProps = {
  title: string
  nodeName: string
  resourceType: GPUResourceType
  instances: ListNodeGPUCardsResponseDataInnerAttachedInstancesInner[]
}

export const FullViewInstanceTable = (props: FullViewInstanceTableProps) => {
  const { title, nodeName, resourceType, instances } = props

  const { t } = useTranslation()

  const [currentPage, setCurrentPage] = useState<number>(1)

  const [itemPerPage, setItemPerPage] = useState<ItemsPerPage>(
    DEFAULT_ITEMS_PER_PAGE,
  )

  const onPageChange = (page: number) => {
    setCurrentPage(page)
  }

  const onItemsPerPageChange = (page: ItemsPerPage) => {
    setItemPerPage(page)
  }

  const instancesInView = useMemo<InstanceTableRow[]>(() => {
    return getItemsInView(instances, currentPage, itemPerPage)
  }, [instances, currentPage, itemPerPage])

  const renderMemoryUsage = (
    memory: ListNodeGPUCardsResponseDataInnerAttachedInstancesInner['memoryUsage'],
  ) => {
    const { allocatedMiB, totalMiB } = memory

    if (allocatedMiB == null || totalMiB == null) {
      return <UnmeasurableValue resourceType={resourceType} />
    }

    const { total, used, sizeUnit } = toReadableUsedSize({
      used: allocatedMiB,
      total: totalMiB,
      originalSizeUnit: 'MiB',
    })
    return `${used} ${sizeUnit} / ${total} ${sizeUnit}`
  }

  const renderActions = (row: InstanceTableRow) => {
    return (
      <div className="flex w-full flex-row gap-x-4">
        <GpuConsoleLink nodeName={nodeName} instanceId={row.id} />
        <InstanceHistoryLinks resourceType={resourceType} links={row.links} />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-y-2">
      <div className="primary-body3 font-semibold text-functional-title">
        {title}
      </div>
      <InstanceTable rows={instancesInView}>
        <InstanceTable.Column
          property="name"
          label={t('nodes.details.attachedInstancesList.instance')}
          emphasize
        />
        {isInstanceProfileAliasSupported(resourceType) && (
          <InstanceTable.Column
            property="profileAlias"
            label={t('nodes.details.attachedInstancesList.alias')}
          />
        )}
        <InstanceTable.Column
          property="utilizationPercent"
          label={t('nodes.details.attachedInstancesList.utilization')}
        >
          {(utilizationPercent) =>
            utilizationPercent == null ? (
              <UnmeasurableValue resourceType={resourceType} />
            ) : (
              `${utilizationPercent} %`
            )
          }
        </InstanceTable.Column>
        <InstanceTable.Column
          property="memoryUsage"
          label={t('nodes.details.attachedInstancesList.memory')}
        >
          {(memory) => renderMemoryUsage(memory)}
        </InstanceTable.Column>
        <InstanceTable.Column
          property="links"
          label={t('nodes.details.attachedInstancesList.action')}
        >
          {(_, row) => renderActions(row)}
        </InstanceTable.Column>
      </InstanceTable>
      <CubePagination
        totalItems={instances.length}
        currentPage={currentPage}
        itemsPerPage={itemPerPage}
        onPageChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
      />
    </div>
  )
}
