import { createSearchParams, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CubeButton } from '@bigstack-oss/cube-ui'
import { MonochromePlus } from '@bigstack-oss/cube-ui/icons'
import { CosOverflowMenu } from '@cube-frontend/ui-library'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'
import { DEFAULT_VENDOR_QUERY_KEY } from '../storageUtils'
import { useStorageVendors } from './useStorageVendors'

export const CreateStorageButton = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const { data: vendors, isLoading: isLoadingVendors } = useStorageVendors()

  return (
    <CosOverflowMenu
      triggerElement={
        <CubeButton
          type="primary"
          usage="icon-left"
          size="sm"
          loading={isLoadingVendors}
          Icon={MonochromePlus}
        >
          {t('integrations.storages.addExternalStorage')}
        </CubeButton>
      }
    >
      <CosOverflowMenu.Title>
        {t('integrations.storages.chooseVendor')}
      </CosOverflowMenu.Title>
      {vendors?.map((vendor) => (
        <CosOverflowMenu.Item
          key={vendor}
          type="plain"
          title={vendor}
          onClick={() =>
            navigate({
              pathname: CosRoutesEnum.INTEGRATIONS_STORAGES_CREATE_PAGE,
              search: createSearchParams({
                [DEFAULT_VENDOR_QUERY_KEY]: vendor,
              }).toString(),
            })
          }
        />
      ))}
    </CosOverflowMenu>
  )
}
