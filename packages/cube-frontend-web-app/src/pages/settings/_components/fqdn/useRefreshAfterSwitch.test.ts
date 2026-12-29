// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FqdnSwitchState } from './useFqdnSwitch'
import {
  REFRESH_DELAY,
  REFRESH_RETRY_INTERVAL,
  useRefreshAfterSwitch,
} from './useRefreshAfterSwitch'

type Phase = FqdnSwitchState['phase']

const advance = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms)
  })

const renderPhase = (getStatus: () => Promise<unknown>, phase: Phase) =>
  renderHook(
    (props: { phase: Phase }) => useRefreshAfterSwitch(props.phase, getStatus),
    { initialProps: { phase } },
  )

describe('useRefreshAfterSwitch', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it.each<Phase>(['switched', 'failed'])(
    'keeps reading after %s until a read succeeds',
    async (phase) => {
      const getStatus = vi
        .fn()
        .mockRejectedValueOnce(new Error('503'))
        .mockRejectedValueOnce(new Error('503'))
        .mockResolvedValue(undefined)
      renderPhase(getStatus, phase)

      await advance(REFRESH_DELAY)
      expect(getStatus).toHaveBeenCalledTimes(1)
      await advance(2 * REFRESH_RETRY_INTERVAL)
      expect(getStatus).toHaveBeenCalledTimes(3)
      await advance(60_000)
      expect(getStatus).toHaveBeenCalledTimes(3)
    },
  )

  it('keeps reading after the notice is closed', async () => {
    const getStatus = vi.fn().mockResolvedValue(undefined)
    const { rerender } = renderPhase(getStatus, 'switched')
    rerender({ phase: 'idle' })
    await advance(REFRESH_DELAY)
    expect(getStatus).toHaveBeenCalledTimes(1)
  })

  it('stops when another switch starts, and on unmount', async () => {
    const getStatus = vi.fn().mockRejectedValue(new Error('503'))
    const { rerender, unmount } = renderPhase(getStatus, 'failed')
    rerender({ phase: 'switching' })
    await advance(60_000)
    expect(getStatus).not.toHaveBeenCalled()

    rerender({ phase: 'failed' })
    await advance(REFRESH_DELAY)
    unmount()
    await advance(60_000)
    expect(getStatus).toHaveBeenCalledTimes(1)
  })
})
