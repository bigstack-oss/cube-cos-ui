import { useTranslation } from 'react-i18next'
import { CubeModal } from '@bigstack-oss/cube-ui'

export type RemoveConfirmModalProps = {
  isOpen: boolean
  onConfirm: () => void
  onClose: () => void
}

export const RemoveConfirmModal = (props: RemoveConfirmModalProps) => {
  const { isOpen, onConfirm, onClose } = props

  const { t } = useTranslation()

  return (
    <CubeModal
      isOpen={isOpen}
      size="sm"
      title={t('integrations.modelList.removeConfirmModal.title')}
      actionText={t('integrations.modelList.removeConfirmModal.remove')}
      onActionClick={onConfirm}
      onCloseClick={onClose}
    >
      <p className="primary-body2 text-functional-text">
        {t('integrations.modelList.removeConfirmModal.message')}
      </p>
    </CubeModal>
  )
}
