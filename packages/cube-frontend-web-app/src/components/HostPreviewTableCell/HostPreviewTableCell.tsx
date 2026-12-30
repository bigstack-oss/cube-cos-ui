import { CubeHyperlink } from '@bigstack-oss/cube-ui'
import { joinHostNames, maxHostsDisplayCount } from './utils'

export type HostPreviewTableCellProps = {
  hostNames: string[]
  onShowAllClick: () => void
}

export const HostPreviewTableCell = (props: HostPreviewTableCellProps) => {
  const { hostNames, onShowAllClick } = props

  const previewHosts = joinHostNames(hostNames.slice(0, maxHostsDisplayCount))

  if (hostNames.length > maxHostsDisplayCount) {
    return (
      <>
        {`${previewHosts},`}
        <CubeHyperlink variant="text-only" onClick={onShowAllClick}>
          [...]
        </CubeHyperlink>
      </>
    )
  }
  return previewHosts
}
