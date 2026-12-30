import { CubeSkeleton } from '@bigstack-oss/cube-ui'

export const ServiceHealthStatusSkeleton = () => {
  return (
    <div className="flex w-[150px] items-center gap-x-2">
      <CubeSkeleton className="size-[13px]" />
      <CubeSkeleton className="h-[16px] w-[129px]" />
    </div>
  )
}
