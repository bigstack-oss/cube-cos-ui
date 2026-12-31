import {
  CubeButton,
  CubeInput,
  CubeStroke,
  CubeTextarea,
} from '@bigstack-oss/cube-ui'
import { CosGeneralPanel } from '@cube-frontend/ui-library'
import { UpsertTriggersPayload } from '../../upsertTriggersUtils'
import { TriggersPreviousButton } from '../TriggersPreviousButton'
import { twMerge } from 'tailwind-merge'
import { useTranslation } from 'react-i18next'

type AddDescriptionProps = {
  isLoading: boolean
  isPublishing: boolean
  /**
   * @default false
   */
  isEditMode?: boolean
  nextButtonText: string
  payload: UpsertTriggersPayload
  errorMessage?: string | undefined
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onDescriptionChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  onPublishClick: (payload: UpsertTriggersPayload) => Promise<void>
}

export const AddDescription = (props: AddDescriptionProps) => {
  const {
    isLoading,
    isPublishing,
    isEditMode = false,
    nextButtonText,
    payload,
    errorMessage,
    onNameChange,
    onDescriptionChange,
    onPublishClick,
  } = props

  const isValueValid = !!payload.name

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-4">
      <CosGeneralPanel>
        <div className="flex flex-col gap-y-4">
          <CubeInput
            isLoading={isLoading}
            label={t('events.triggers.upsert.triggerName.title')}
            placeholder={t('events.triggers.upsert.triggerName.placeholder')}
            value={payload?.name}
            onChange={onNameChange}
            className={twMerge(
              'max-w-[512px]',
              isEditMode && 'cursor-not-allowed',
            )}
            disabled={isEditMode}
          />
          <CubeTextarea
            isLoading={isLoading}
            label={t('events.triggers.upsert.description.title')}
            placeholder={t('events.triggers.upsert.description.placeholder')}
            maxLength={200}
            value={payload?.description}
            onChange={onDescriptionChange}
          />
        </div>
      </CosGeneralPanel>
      <CubeStroke type="dot" />
      {errorMessage && (
        <div className="primary-body3 text-status-negative">{errorMessage}</div>
      )}
      <div className="flex items-center gap-x-4">
        <TriggersPreviousButton />
        <CubeButton
          loading={isPublishing}
          disabled={!isValueValid}
          onClick={() => onPublishClick(payload)}
          className="self-start"
        >
          {nextButtonText}
        </CubeButton>
      </div>
    </div>
  )
}
