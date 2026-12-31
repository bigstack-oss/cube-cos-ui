import { CubeModal } from '@bigstack-oss/cube-ui'
import { joinHostNames } from './utils'

export type HostListModalProps = {
  isOpen: boolean
  hostNames: string[]
  onCloseClick: () => void
}

export const HostListModal = (props: HostListModalProps) => {
  const { isOpen, hostNames, onCloseClick } = props
  return (
    <CubeModal
      title="Hosts"
      size="sm"
      isOpen={isOpen}
      isActionButtonVisible={false}
      onCloseClick={onCloseClick}
    >
      <div className="primary-body4 text-functional-text">
        {joinHostNames(hostNames)}
      </div>
    </CubeModal>
  )
}
