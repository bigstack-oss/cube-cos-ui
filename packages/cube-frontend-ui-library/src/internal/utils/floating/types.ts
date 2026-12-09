import { CSSProperties } from 'react'

export type VerticalPlacement = 'top' | 'bottom'

export type HorizontalPlacement = 'left' | 'center' | 'right' | 'follow-cursor'

export type Placement = `${VerticalPlacement}-${HorizontalPlacement}`

export type Offsets = {
  x?: number
  y?: number
}

export type FloatingStyle = Pick<
  CSSProperties,
  'position' | 'visibility' | 'top' | 'left'
> & {
  /** Room on the chosen side; a floating element may cap its height to it. */
  '--cos-floating-max-height'?: string
}

/** Room for the floating element above and below its anchor, in px. */
export type VerticalSpace = {
  above: number
  below: number
}

export type XBoundary = {
  left: number
  right: number
}

export type YBoundary = {
  top: number
  bottom: number
}

export type XYBoundary = XBoundary & YBoundary

export type Size = {
  width: number
  height: number
}
