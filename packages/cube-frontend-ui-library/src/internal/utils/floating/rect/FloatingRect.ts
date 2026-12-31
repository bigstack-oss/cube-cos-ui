import { computeIdealPlacement } from '../autoPlacement/computeIdealPlacement'
import {
  FloatingStyle,
  Offsets,
  Placement,
  Size,
  VerticalSpace,
  XYBoundary,
} from '../types'
import { splitPlacements } from '../splitPlacements'
import { computeFloatingBoundary } from './computeFloatingBoundary'
import { computeTranslateX } from './computeTranslateX'

interface IFloatingRect {
  resolveStyles: () => ResolvedFloatingStyles
}

type FloatingRectArgs = {
  anchorDomRect: DOMRect
  size: Size
  placement: Placement
  offsets?: Partial<Offsets>
  mouseX?: number
}

export type ResolvedFloatingStyles = {
  idealPlacement: Placement
  floatingStyle: FloatingStyle
  translateX: number
}

// TODO: Add unit tests.
export class FloatingRect implements IFloatingRect {
  private readonly _anchorDomRect: DOMRect
  private readonly _size: Size
  private readonly _originalPlacement: Placement
  private readonly _offsets: Offsets | undefined = undefined
  private readonly _mouseX: number = 0

  constructor(args: FloatingRectArgs) {
    const { anchorDomRect, size, placement, offsets, mouseX } = args

    this._anchorDomRect = anchorDomRect
    this._size = size
    this._originalPlacement = placement
    this._offsets = offsets
    this._mouseX = mouseX ?? 0
  }

  resolveStyles(): ResolvedFloatingStyles {
    const floatingBoundary = computeFloatingBoundary(
      this._anchorDomRect,
      this._size,
      this._originalPlacement,
      this._offsets,
      this._mouseX,
    )

    let finalBoundary: XYBoundary = { ...floatingBoundary }

    const overflowPx = this.computeOverflowPx(floatingBoundary)

    const verticalSpace = this.computeVerticalSpace()

    const idealPlacement = computeIdealPlacement(
      this._originalPlacement,
      overflowPx,
      { ...verticalSpace, height: this._size.height },
    )

    if (idealPlacement !== this._originalPlacement) {
      finalBoundary = computeFloatingBoundary(
        this._anchorDomRect,
        this._size,
        idealPlacement,
        this._offsets,
        this._mouseX,
      )
    }

    const translateX = computeTranslateX(idealPlacement, overflowPx)

    const floatingStyle: FloatingStyle = {
      position: 'absolute',
      // Convert the position from viewport-relative coordinates to document-relative coordinates.
      top: finalBoundary.top + window.scrollY,
      left: finalBoundary.left + window.scrollX + translateX,
      // Room on the chosen side. It depends only on the anchor, so a menu
      // capped to it keeps its placement on the next measure.
      '--cos-floating-max-height': `${Math.max(
        splitPlacements(idealPlacement)[0] === 'bottom'
          ? verticalSpace.below
          : verticalSpace.above,
        0,
      )}px`,
    }

    return {
      idealPlacement,
      floatingStyle,
      translateX,
    }
  }

  private computeVerticalSpace(): VerticalSpace {
    const yOffset = this._offsets?.y ?? 0
    return {
      above: this._anchorDomRect.top - yOffset,
      below:
        document.documentElement.clientHeight -
        this._anchorDomRect.bottom -
        yOffset,
    }
  }

  private computeOverflowPx(floatingBoundary: XYBoundary): XYBoundary {
    const { top, left } = floatingBoundary
    const { clientWidth, clientHeight } = document.documentElement
    return {
      top: top < 0 ? Math.abs(top) : 0,
      right: Math.max(floatingBoundary.right - clientWidth, 0),
      bottom: Math.max(floatingBoundary.bottom - clientHeight, 0),
      left: left < 0 ? Math.abs(left) : 0,
    }
  }
}
