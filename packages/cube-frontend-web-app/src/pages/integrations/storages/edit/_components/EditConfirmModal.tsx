import { useTranslation } from 'react-i18next'
import { CubeModal } from '@bigstack-oss/cube-ui'

export type EditConfirmModalProps = {
  isOpen: boolean
  isUpdating: boolean
  confirm: () => Promise<void>
  cancel: () => void
}

export const EditConfirmModal = (props: EditConfirmModalProps) => {
  const { isOpen, isUpdating, confirm, cancel } = props

  const { t } = useTranslation()

  return (
    <CubeModal
      isOpen={isOpen}
      title={t('integrations.storages.upsert.editConfirmModal.title')}
      actionText={t('integrations.storages.upsert.editConfirmModal.yesUpdate')}
      actionButtonProps={{ loading: isUpdating }}
      isCancelButtonVisible={!isUpdating}
      onActionClick={confirm}
      onCloseClick={cancel}
    >
      <p className="whitespace-pre-wrap">
        {t('integrations.storages.upsert.editConfirmModal.message')}
      </p>
    </CubeModal>
  )
}
