import { PropsWithChildren, useContext } from 'react'
import { DataCenterContext } from './DataCenterContext'
import { CubeTimeZoneContext } from '@bigstack-oss/cube-ui'

export const CosTimeZoneProvider = (props: PropsWithChildren) => {
  const { children } = props

  const { dataCenter } = useContext(DataCenterContext)

  if (!dataCenter) return null

  const { utcTimeZone } = dataCenter

  return (
    <CubeTimeZoneContext.Provider value={utcTimeZone}>
      {children}
    </CubeTimeZoneContext.Provider>
  )
}
