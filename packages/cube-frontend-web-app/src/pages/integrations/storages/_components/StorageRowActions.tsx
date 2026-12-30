import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import {
  MonochromeDelete,
  MonochromeEdit,
  MonochromeOverflowMenuHorizontal,
} from '@bigstack-oss/cube-ui/icons'
import { CosOverflowMenu } from '@cube-frontend/ui-library'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'
import { StorageRow } from '../storageUtils'
import { UseStorageTable } from './useStorageTable'

export type StorageRowActionsProps = {
  row: StorageRow
  rowActions: Pick<UseStorageTable['rowActions'], 'setDefault' | 'delete'>
}

export const StorageRowActions = (props: StorageRowActionsProps) => {
  const { row, rowActions } = props

  const {
    setDefault: setDefaultStatus,
    edit: editStatus,
    delete: deleteStatus,
  } = row.rowStates

  const { t } = useTranslation()

  return (
    <div className="flex items-center justify-end gap-x-2">
      <div className="flex items-center justify-end">
        {!editStatus.hidden && (
          <Link to={CosRoutesEnum.INTEGRATIONS_STORAGES_EDIT_PAGE(row.name)}>
            <CubeButton
              type="ghost"
              usage="icon-only"
              size="md"
              disabled={editStatus.disabled}
              Icon={MonochromeEdit}
              aria-label={t('common.action.edit')}
            />
          </Link>
        )}
        {!deleteStatus.hidden && (
          <CubeButton
            type="ghost"
            usage="icon-only"
            size="md"
            Icon={MonochromeDelete}
            aria-label={t('common.action.delete')}
            disabled={deleteStatus.disabled}
            loading={deleteStatus.loading}
            onClick={() => rowActions.delete.openConfirmModal(row.name)}
          />
        )}
      </div>
      <CosOverflowMenu
        triggerElement={
          <MonochromeOverflowMenuHorizontal className="icon-md cursor-pointer" />
        }
      >
        <CosOverflowMenu.Item
          title={t('integrations.storages.setDefaultStorage')}
          type="plain"
          disabled={setDefaultStatus.disabled}
          onClick={() => rowActions.setDefault(row.name)}
        />
      </CosOverflowMenu>
    </div>
  )
}
