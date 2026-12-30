import { useTranslation } from 'react-i18next'
import {
  ListNodeDevicesResponseDataInnerOsdDaemonsInner,
  ListNodeDevicesResponseDataInnerOsdDaemonsInnerStatusCurrentEnum,
} from '@cube-frontend/api'
import { CubeIconText, CubeIconTextType } from '@bigstack-oss/cube-ui'

type DaemonsInfoProps = {
  daemons: ListNodeDevicesResponseDataInnerOsdDaemonsInner[]
}

const iconTypeMap: Record<
  ListNodeDevicesResponseDataInnerOsdDaemonsInnerStatusCurrentEnum,
  CubeIconTextType
> = {
  up: 'positive',
  down: 'error',
  error: 'error',
  warning: 'warning',
}

export const DaemonsInfo = (props: DaemonsInfoProps) => {
  const { daemons } = props

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-1.5">
      {daemons.map((daemon) => (
        <div key={daemon.id} className="flex items-center gap-x-1.5">
          <span className="primary-body4 text-functional-text">
            {daemon.id}
          </span>
          <CubeIconText type={iconTypeMap[daemon.status.current]}>
            {t(`nodes.details.devices.osdStatus.${daemon.status.current}`)}
          </CubeIconText>
        </div>
      ))}
    </div>
  )
}
