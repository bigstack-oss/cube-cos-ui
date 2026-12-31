import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'

export type FooterProps = {
  isSaving: boolean
  submitButtonText: string
  isSubmitDisabled: boolean
  onConfirm: () => void
  onCancel: () => void
}

export const Footer = (props: FooterProps) => {
  const { onConfirm, onCancel, isSaving, submitButtonText, isSubmitDisabled } =
    props

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex items-center gap-x-4">
        <CubeButton
          type="primary"
          onClick={onConfirm}
          loading={isSaving}
          disabled={isSubmitDisabled}
        >
          {submitButtonText}
        </CubeButton>
        <CubeButton type="ghost" onClick={onCancel} disabled={isSaving}>
          {t('integrations.storages.upsert.cancel')}
        </CubeButton>
      </div>
    </div>
  )
}
