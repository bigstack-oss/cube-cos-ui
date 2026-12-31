import { CubeSkeleton } from '@bigstack-oss/cube-ui'

export const RankingItemSkeleton = () => {
  return (
    <div className="flex h-[36px] w-full items-center gap-x-2">
      <CubeSkeleton className="h-[18px] w-[140px]" />
      <div className="flex flex-1 items-center gap-x-1.5">
        <CubeSkeleton className="h-[15px] w-[44px]" />
        <CubeSkeleton className="h-[3px] flex-1" />
      </div>
    </div>
  )
}
