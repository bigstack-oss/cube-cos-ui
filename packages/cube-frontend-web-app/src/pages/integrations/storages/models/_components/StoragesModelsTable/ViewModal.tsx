import { useTranslation } from 'react-i18next'
import YAML from 'yaml'
import { CubeModal } from '@bigstack-oss/cube-ui'
import { CosLogConsole } from '@cube-frontend/ui-library'
import { StorageModelRow } from '../../storagesModelsPageUtils'

export type ViewModalProps = {
  row?: StorageModelRow
  isOpen: boolean
  onClose: () => void
}

const formatModel = (row: StorageModelRow) => YAML.stringify(row)

export const ViewModal = (props: ViewModalProps) => {
  const { isOpen, row, onClose } = props

  const name = row ? row.driver : ''

  const { t } = useTranslation()

  return (
    <CubeModal
      isOpen={isOpen}
      title={t('integrations.modelList.detailsModal.title')}
      size="md"
      isActionButtonVisible={false}
      onCloseClick={onClose}
    >
      {row && (
        <CosLogConsole title={{ label: name }}>
          {formatModel(row)}
        </CosLogConsole>
      )}
    </CubeModal>
  )
}
