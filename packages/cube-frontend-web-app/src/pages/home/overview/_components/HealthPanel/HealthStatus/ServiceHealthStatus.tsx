import { GetHealthsResponseDataServicesInner } from '@cube-frontend/api'
import { CubeLoadingSpinner } from '@bigstack-oss/cube-ui'
import {
  MonochromeCheckmarkCircleFill,
  MonochromeWarningFilled,
} from '@bigstack-oss/cube-ui/icons'
import { serviceNameToLabel } from '@cube-frontend/web-app/pages/home/health/homeHealthPageUtils'

type ServiceHealthStatusProps = {
  service: GetHealthsResponseDataServicesInner
}

export const ServiceHealthStatus = (props: ServiceHealthStatusProps) => {
  const { service } = props

  return (
    <div className="flex w-[150px] items-center gap-x-2 text-functional-text">
      {service.status.isFixing ? (
        <CubeLoadingSpinner variant="dot45" />
      ) : service.status.current === 'ok' ? (
        <MonochromeCheckmarkCircleFill className="icon-md text-status-positive" />
      ) : (
        <MonochromeWarningFilled className="icon-md text-status-negative" />
      )}
      <div
        className={
          service.status.current === 'ok'
            ? 'text-functional-text'
            : 'text-status-negative'
        }
      >
        {serviceNameToLabel(service.name)}
      </div>
    </div>
  )
}
