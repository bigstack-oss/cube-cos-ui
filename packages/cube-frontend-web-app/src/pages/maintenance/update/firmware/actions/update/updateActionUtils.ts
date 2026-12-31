import {
  GetFirmwareUpgradeProgressResponseDataProgressesInner,
  ListFirmwareUpdatableNodesResponseDataInner,
} from '@cube-frontend/api'
import { CubeTableRow } from '@bigstack-oss/cube-ui'

export type UpdatableNodeRow = ListFirmwareUpdatableNodesResponseDataInner &
  CubeTableRow

export const toUpdatableNodeRow = (
  node: ListFirmwareUpdatableNodesResponseDataInner,
): UpdatableNodeRow => ({
  ...node,
  id: node.name,
})

export type UpdateProgressRow =
  GetFirmwareUpgradeProgressResponseDataProgressesInner & CubeTableRow

export const toProgressRow = (
  progress: GetFirmwareUpgradeProgressResponseDataProgressesInner,
): UpdateProgressRow => ({
  ...progress,
  id: progress.host,
})
