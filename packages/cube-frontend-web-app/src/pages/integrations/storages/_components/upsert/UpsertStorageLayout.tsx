import { CubeBackButton } from '@bigstack-oss/cube-ui'
import { CosRoutesEnum } from '@cube-frontend/web-app/enum/routes'
import { PropsWithChildren } from 'react'
import { Link } from 'react-router'

export type UpsertStorageLayoutProps = {
  title: string
} & PropsWithChildren

export const UpsertStorageLayout = (props: UpsertStorageLayoutProps) => {
  const { title, children } = props

  return (
    <div className="my-1 flex flex-col gap-y-4">
      <CubeBackButton
        backButtonContainer={{
          Component: Link,
          props: { to: CosRoutesEnum.INTEGRATIONS_STORAGES_PAGE },
        }}
      >
        {title}
      </CubeBackButton>
      {children}
    </div>
  )
}
