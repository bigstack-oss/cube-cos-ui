import { useEffect, useState } from 'react'
import { FqdnSwitchState } from './useFqdnSwitch'

// cube-cos-api restarts on every node a few seconds after a switch.
export const REFRESH_DELAY = 10 * 1000
export const REFRESH_RETRY_INTERVAL = 5 * 1000

/**
 * Reads the status again once a switch ended, and keeps trying until a read
 * succeeds: cube-cos-api can take longer than the delay to come back. Closing
 * the switch's notice does not stop it.
 */
export const useRefreshAfterSwitch = (
  phase: FqdnSwitchState['phase'],
  getStatus: () => Promise<unknown>,
) => {
  const [isStale, setIsStale] = useState(false)

  useEffect(() => {
    if (phase === 'switched' || phase === 'failed') {
      setIsStale(true)
    } else if (phase === 'switching') {
      // The caller polls the status meanwhile.
      setIsStale(false)
    }
  }, [phase])

  useEffect(() => {
    if (!isStale) return

    let isActive = true
    let timeoutId: ReturnType<typeof setTimeout>

    const refresh = async () => {
      try {
        await getStatus()
        if (isActive) setIsStale(false)
      } catch {
        if (isActive) timeoutId = setTimeout(refresh, REFRESH_RETRY_INTERVAL)
      }
    }
    timeoutId = setTimeout(refresh, REFRESH_DELAY)

    return () => {
      isActive = false
      clearTimeout(timeoutId)
    }
  }, [isStale, getStatus])
}
