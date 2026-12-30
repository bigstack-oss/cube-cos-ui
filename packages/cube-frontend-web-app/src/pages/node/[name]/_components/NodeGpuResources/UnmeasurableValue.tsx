import { GPUResourceType } from '@cube-frontend/api'
import { CubeTooltip } from '@bigstack-oss/cube-ui'
import { MonochromeInformationCircle } from '@bigstack-oss/cube-ui/icons'
import { useTranslation } from 'react-i18next'
import { getUnmeasurableReasonKey } from './utils'

export type UnmeasurableValueProps = {
  resourceType: GPUResourceType
}

/**
 * A GPU number the host cannot read comes back as `null`, not `0`. Say the
 * number is unavailable instead of printing a dash nobody can interpret, and
 * name the hardware reason when the reader hovers the info icon.
 */
export const UnmeasurableValue = (props: UnmeasurableValueProps) => {
  const { resourceType } = props

  const { t } = useTranslation()

  return (
    <div className="flex items-center gap-x-2 text-functional-text-light">
      <span>{t('nodes.details.gpuList.unmeasurable.label')}</span>
      <CubeTooltip
        hoverContent={{ message: t(getUnmeasurableReasonKey(resourceType)) }}
        placement="top-left"
      >
        <MonochromeInformationCircle className="icon-md shrink-0" />
      </CubeTooltip>
    </div>
  )
}
