import { useCubeToast } from '@bigstack-oss/cube-ui'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { parseErrorMessage } from '@cube-frontend/web-app/utils/errorMessage'
import dayjs from 'dayjs'
import { uniqueId } from 'lodash'
import { useContext } from 'react'

type UseShowErrorToast = (error: unknown) => void

/**
 * This hook has a dependency on the data center.
 * Do not use it outside of `<Content>`.
 */
export const useShowErrorToast = (): UseShowErrorToast => {
  const { addToast } = useCubeToast()

  const { dataCenter } = useContext(DataCenterContext)

  const showErrorToast = (error: unknown): void => {
    const errorMessage =
      parseErrorMessage(error) ||
      // TODO: i18n.
      'Unknown error occurred, please try again.'

    const now = dayjs.utc().utcOffset(dataCenter!.utcTimeZone)

    addToast({
      id: uniqueId('error-toast'),
      type: 'error',
      message: errorMessage,
      time: now.format('YYYY/MM/DD HH:mm'),
    })
  }

  return showErrorToast
}
