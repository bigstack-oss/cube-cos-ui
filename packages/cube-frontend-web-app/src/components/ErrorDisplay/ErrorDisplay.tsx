import { CubeButton } from '@bigstack-oss/cube-ui'
import { twMerge } from 'tailwind-merge'

type ErrorDisplayProps = {
  title: string
  message: string
}

export const ErrorDisplay = (props: ErrorDisplayProps) => {
  const { title, message } = props

  const onGoBackClick = (): void => {
    // Error boundary will be reset by the `resetKeys` property on
    // the nearest `<ErrorBoundary>` element.
    history.back()
  }

  return (
    <div className="flex flex-col items-center gap-y-6">
      <div
        className={twMerge([
          'h-36 font-urbanist text-[120px] font-semibold leading-[normal]',
          'bg-clip-text text-transparent bg-image-scene-gradient',
        ])}
      >
        {title}
      </div>
      <div className="primary-body3 w-[600px] text-center text-functional-text">
        {message}
      </div>
      <CubeButton onClick={onGoBackClick}>Go back</CubeButton>
    </div>
  )
}
