import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { useOpenState } from '@cube-frontend/web-app/hooks/useOpenState/useOpenState'
import { ConfirmAbortModal } from './ConfirmAbortModal'

type AbortButtonProps = {
  firmwareVersion: string
  onAborted: () => unknown
}

export const AbortButton = (props: AbortButtonProps) => {
  const { firmwareVersion, onAborted: onAbortedProp } = props

  const { isOpen, open: openModal, close: closeModal } = useOpenState()

  const onAborted = (): void => {
    onAbortedProp()
    closeModal()
  }

  const { t } = useTranslation()

  return (
    <>
      <CubeButton
        htmlType="button"
        type="secondary"
        className="ml-auto"
        size="lg"
        onClick={openModal}
      >
        {t('maintenance.update.firmware.updateModal.abort')}
      </CubeButton>
      <ConfirmAbortModal
        isOpen={isOpen}
        firmwareVersion={firmwareVersion}
        onAborted={onAborted}
        onCloseClick={closeModal}
      />
    </>
  )
}
