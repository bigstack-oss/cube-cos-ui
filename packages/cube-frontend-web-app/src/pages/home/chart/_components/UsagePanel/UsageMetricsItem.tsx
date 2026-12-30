import { CubeSkeleton } from '@bigstack-oss/cube-ui'
import { CosProgressBarChart } from '@cube-frontend/ui-library'
import { useTranslation } from 'react-i18next'

type UsageMetricsItemProps = {
  name: string
  nodeCount?: number
  cpuUsedPercent: number
  memoryUsedPercent: number
  isLoading: boolean
}

export const UsageMetricsItem = (props: UsageMetricsItemProps) => {
  const { name, nodeCount, cpuUsedPercent, memoryUsedPercent, isLoading } =
    props

  const { t } = useTranslation()

  const renderNodeCount = () => {
    if (nodeCount === undefined) return null
    if (isLoading) return <CubeSkeleton className="h-[18px] w-[48px]" />

    return (
      <span className="primary-body3 text-functional-text">{nodeCount}</span>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-y-3">
      <div className="flex items-center gap-x-3">
        <span className="primary-body2 font-medium text-functional-title">
          {name}
        </span>
        {renderNodeCount()}
      </div>
      <div className="flex gap-x-6">
        <CosProgressBarChart
          isLoading={isLoading}
          progress={cpuUsedPercent}
          title={t('home.chart.usage.cpu')}
        />
        <CosProgressBarChart
          isLoading={isLoading}
          progress={memoryUsedPercent}
          title={t('home.chart.usage.memory')}
        />
      </div>
    </div>
  )
}
