import { CubeStroke } from '@bigstack-oss/cube-ui'
import { StorageForm, StorageFormError } from '../../storageFormUtils'
import { DriverSection } from './DriverSection'
import { ExtraSettingsSection } from './ExtraSettingsSection'
import { ExtraConfigFileSection } from './ExtraConfigFileSection'
import { VolumeTypeSection } from './VolumeTypeSection'
import { ImageSection } from './ImageSection'
import { StorageFormState } from '../StorageDetailsForm'
import { ListIntegrationStorageModelsResponseDataInner } from '@cube-frontend/api'

export type ModelBasedSectionProps = {
  selectedModel: ListIntegrationStorageModelsResponseDataInner | undefined
  storage: StorageForm
  setStorage: React.Dispatch<React.SetStateAction<StorageForm>>
  formState: StorageFormState
  fieldErrors: StorageFormError | undefined
}

export const ModelBasedSection = (props: ModelBasedSectionProps) => {
  const { selectedModel, storage, setStorage, formState, fieldErrors } = props
  const { service, volumeType } = storage.storage
  const { driverSection, extraSettings, extraConfigFiles } = service
  const { settings: volumeTypeSettings } = volumeType

  const showDriverSection = driverSection.length > 0
  const showExtraSettings = extraSettings.length > 0
  const showExtraConfigFiles = extraConfigFiles.length > 0
  const showVolumeTypeSettings = volumeTypeSettings.length > 0

  return (
    <>
      {selectedModel && (
        <ImageSection
          storage={storage}
          setStorage={setStorage}
          formState={formState}
        />
      )}
      {showDriverSection && (
        <>
          <CubeStroke type="regular" />
          <DriverSection
            storage={storage}
            setStorage={setStorage}
            formState={formState}
            fieldErrors={fieldErrors}
          />
        </>
      )}

      {showVolumeTypeSettings && (
        <>
          <CubeStroke type="regular" />
          <VolumeTypeSection
            storage={storage}
            setStorage={setStorage}
            formState={formState}
            fieldErrors={fieldErrors}
          />
        </>
      )}
      {showExtraSettings && (
        <>
          <CubeStroke type="regular" />
          <ExtraSettingsSection
            storage={storage}
            setStorage={setStorage}
            formState={formState}
            fieldErrors={fieldErrors}
          />
        </>
      )}
      {showExtraConfigFiles && (
        <>
          <CubeStroke type="regular" />
          <ExtraConfigFileSection
            storage={storage}
            setStorage={setStorage}
            formState={formState}
            fieldErrors={fieldErrors}
          />
        </>
      )}
    </>
  )
}
