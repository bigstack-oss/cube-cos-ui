import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Placement } from '../types'
import { FloatingRect } from './FloatingRect'

const VIEWPORT = { width: 1511, height: 760 }

const anchor = (top: number, height = 38): DOMRect =>
  ({
    top,
    bottom: top + height,
    left: 256,
    right: 616,
    width: 360,
    height,
    x: 256,
    y: top,
  }) as DOMRect

const resolve = (
  anchorTop: number,
  menuHeight: number,
  placement: Placement = 'bottom-left',
) =>
  new FloatingRect({
    anchorDomRect: anchor(anchorTop),
    size: { width: 360, height: menuHeight },
    placement,
    offsets: { y: 8 },
  }).resolveStyles()

describe('FloatingRect vertical placement', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { scrollX: 0, scrollY: 0 })
    vi.stubGlobal('document', {
      documentElement: {
        clientWidth: VIEWPORT.width,
        clientHeight: VIEWPORT.height,
      },
    })
  })
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('keeps a menu that fits neither side inside the window (#925)', () => {
    // Driver Assign server dialog at 760px: 430px below, 276px above.
    const { idealPlacement, floatingStyle } = resolve(284, 442)
    expect(idealPlacement).toBe('bottom-left')
    expect(floatingStyle.top).toBe(330)
    expect(floatingStyle['--cos-floating-max-height']).toBe('430px')
  })

  it('opens upward when the top has more room', () => {
    const { idealPlacement, floatingStyle } = resolve(600, 300)
    expect(idealPlacement).toBe('top-left')
    expect(floatingStyle.top).toBe(292)
    expect(floatingStyle['--cos-floating-max-height']).toBe('592px')
  })

  it('keeps the requested side when the menu fits there', () => {
    const { idealPlacement, floatingStyle } = resolve(100, 300)
    expect(idealPlacement).toBe('bottom-left')
    expect(floatingStyle.top).toBe(146)
  })

  it('keeps a top placement that fits', () => {
    const { idealPlacement } = resolve(600, 300, 'top-left')
    expect(idealPlacement).toBe('top-left')
  })

  it('does not move a capped menu on the next measure', () => {
    const first = resolve(284, 442)
    const second = resolve(
      284,
      parseInt(first.floatingStyle['--cos-floating-max-height'] ?? ''),
    )
    expect(second.idealPlacement).toBe(first.idealPlacement)
    expect(second.floatingStyle.top).toBe(first.floatingStyle.top)
  })
})
