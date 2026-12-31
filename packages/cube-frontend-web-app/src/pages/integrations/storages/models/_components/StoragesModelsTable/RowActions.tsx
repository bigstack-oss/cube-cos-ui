import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { CubeButton, CubeOverflowMenu } from '@bigstack-oss/cube-ui'
import { MonochromeDelete } from '@bigstack-oss/cube-ui/icons'
import { MoreActionsButton } from '@cube-frontend/web-app/components/MoreActionsButton'
import {
  MODEL_UPLOAD_FILE_TYPE,
  StorageModelRow,
} from '../../storagesModelsPageUtils'
import { UploadInput } from '../UploadButton/UploadInput'

export type RowActionsProps = {
  row: StorageModelRow
  onReplace: (name: string, file: File) => void
  onRemove: (row: StorageModelRow) => void
}
export const RowActions = (props: RowActionsProps) => {
  const { row, onReplace, onRemove } = props

  const { t } = useTranslation()

  const inputRef = useRef<HTMLInputElement>(null)

  const selectFile = () => {
    inputRef.current?.click()
  }

  const handleFileSelect = async (file: File) => onReplace(row.driver, file)

  return (
    <div className="flex items-center justify-end gap-x-2">
      <CubeButton
        type="ghost"
        usage="icon-only"
        size="md"
        Icon={MonochromeDelete}
        aria-label={t('common.action.delete')}
        disabled={row.state.isProcessing}
        onClick={() => onRemove(row)}
      />
      <CubeOverflowMenu triggerElement={<MoreActionsButton />}>
        <CubeOverflowMenu.Item
          title={t('integrations.modelList.uploadToReplace')}
          disabled={row.state.isProcessing}
          onClick={selectFile}
        />
      </CubeOverflowMenu>
      <UploadInput
        ref={inputRef}
        accept={MODEL_UPLOAD_FILE_TYPE}
        onFileSelect={handleFileSelect}
      />
    </div>
  )
}
