import { createSearchParams, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CubeButton, CubeOverflowMenu } from '@bigstack-oss/cube-ui'
import { MonochromePlus } from '@bigstack-oss/cube-ui/icons'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'
import { DEFAULT_VENDOR_QUERY_KEY } from '../storageUtils'
import { useStorageVendors } from './useStorageVendors'

export const CreateStorageButton = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const { data: vendors, isLoading: isLoadingVendors } = useStorageVendors()

  return (
    <CubeOverflowMenu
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
      <CubeOverflowMenu.Title>
        {t('integrations.storages.chooseVendor')}
      </CubeOverflowMenu.Title>
      {vendors?.map((vendor) => (
        <CubeOverflowMenu.Item
          key={vendor}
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
    </CubeOverflowMenu>
  )
}
