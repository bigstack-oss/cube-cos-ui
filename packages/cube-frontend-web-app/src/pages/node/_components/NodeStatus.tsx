import { NodeStatusEnum } from '@cube-frontend/api'
import { CubeStatus } from '@bigstack-oss/cube-ui'
import { nodeStatusTranslationKeys } from '@cube-frontend/web-app/utils/node'
import { useTranslation } from 'react-i18next'

export type NodeStatusProps = {
  status: NodeStatusEnum
}

export const NodeStatus = (props: NodeStatusProps) => {
  const { status } = props

  const { t } = useTranslation()

  return (
    <CubeStatus
      status={status}
      message={t(nodeStatusTranslationKeys[status])}
    />
  )
}
