import {
  GetHealthsResponseDataOverallStatusCurrentEnum,
  GetHealthsResponseDataServicesInner,
} from '@cube-frontend/api'
import {
  CubeButton,
  CubeLoadingSpinner,
  CubeSkeleton,
} from '@bigstack-oss/cube-ui'
import {
  MonochromeCheckmarkCircleFill,
  MonochromeWarningFilled,
} from '@bigstack-oss/cube-ui/icons'
import { CosDashboardPanel } from '@cube-frontend/ui-library'
import { cva } from 'class-variance-authority'
import { ClassValue } from 'class-variance-authority/types'
import { range } from 'lodash'
import { serviceNameToLabel } from '../../../health/homeHealthPageUtils'
import { useTranslation } from 'react-i18next'

type ServiceErrorProps = {
  service: GetHealthsResponseDataServicesInner
}

const nameLabel = cva('primary-body3 font-semibold', {
  variants: {
    status: {
      ok: 'text-functional-text',
      ng: 'text-status-negative',
    } satisfies Record<
      GetHealthsResponseDataOverallStatusCurrentEnum,
      ClassValue
    >,
  },
})

const ServiceError = (props: ServiceErrorProps) => {
  const { service } = props

  const { t } = useTranslation()

  return (
    <div className="flex items-center gap-x-5">
      <div className="flex items-center gap-x-2">
        {service.status.isFixing ? (
          <CubeLoadingSpinner variant="dot45" />
        ) : service.status.current === 'ok' ? (
          <MonochromeCheckmarkCircleFill className="icon-md text-status-positive" />
        ) : (
          <MonochromeWarningFilled className="icon-md text-status-negative" />
        )}
        <span className={nameLabel({ status: service.status.current })}>
          {serviceNameToLabel(service.name)}
        </span>
      </div>
      <div className="primary-body4 text-functional-text-light">
        {service.status.isFixing
          ? `${t('home.health.fixing')}...`
          : service.modules
              .map((module) => {
                const name = module.name
                const status = module.status.current
                const statusDisplay = status === 'ng' ? 'x' : 'v'
                return `${name}(${statusDisplay})`
              })
              .join('; ')}
      </div>
    </div>
  )
}

const ErrorServiceSkeleton = () => {
  return (
    <div className="flex flex-1 items-center">
      <CubeSkeleton className="size-[13px]" />
      <CubeSkeleton className="ml-2 h-[16px] w-[129px]" />
      <CubeSkeleton className="ml-5 h-[16px] w-[80px]" />
    </div>
  )
}

export type HealthErrorProps = {
  isLoading: boolean
  errorServices: GetHealthsResponseDataServicesInner[]
  isRepairButtonLoading: boolean
  isRepairDone: boolean
  onRepairClick: () => void
}

export const HealthError = (props: HealthErrorProps) => {
  const {
    isLoading,
    errorServices,
    isRepairButtonLoading,
    isRepairDone,
    onRepairClick,
  } = props

  const { t } = useTranslation()

  const renderErrorServices = () => {
    if (isLoading) {
      return range(2).map((i) => <ErrorServiceSkeleton key={i} />)
    }

    return errorServices.map((service) => (
      <ServiceError key={service.name} service={service} />
    ))
  }

  const renderRepairButton = () => {
    if (isLoading) {
      return <CubeButton.Skeleton size="md" />
    }

    if (isRepairDone) {
      return (
        <span className="secondary-body3 font-semibold text-status-positive">
          {t('home.health.done')}!
        </span>
      )
    }

    return (
      <CubeButton
        size="md"
        loading={isRepairButtonLoading}
        onClick={onRepairClick}
      >
        {t('home.health.repair')}
      </CubeButton>
    )
  }

  return (
    <CosDashboardPanel.Item topic={t('home.health.error')}>
      <div className="flex items-center justify-between gap-x-5">
        <div className="flex flex-1 flex-col gap-y-2">
          {renderErrorServices()}
        </div>
        {renderRepairButton()}
      </div>
    </CosDashboardPanel.Item>
  )
}
