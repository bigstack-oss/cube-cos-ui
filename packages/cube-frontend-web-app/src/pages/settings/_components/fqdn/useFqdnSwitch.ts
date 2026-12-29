import { FqdnStatus } from '@cube-frontend/api'
import { fqdnApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { parseErrorMessage } from '@cube-frontend/web-app/utils/errorMessage'
import { useContext, useEffect, useState } from 'react'
import {
  getSwitchOutcome,
  getSwitchOutput,
  isCutOffWhileSwitching,
  isSwitchRefused,
  isSwitchUnrecorded,
  SWITCH_RECORD_TIMEOUT,
} from './fqdnUtils'

export type FqdnSwitchState =
  | { phase: 'idle' }
  /**
   * `cutOffAt`: when the call ended without an answer from cube-cos-api. From
   * then on only the last switch that GET /fqdn records can tell how it ended.
   * `previousId` is that record's id before this switch started.
   */
  | {
      phase: 'switching'
      target: string
      cutOffAt: number | undefined
      previousId: string | undefined
    }
  | { phase: 'switched'; target: string }
  | { phase: 'failed'; target: string; message: string; output?: string }
  /**
   * cube-cos-api refused the switch before it changed anything.
   */
  | { phase: 'refused'; target: string; message: string }
  /**
   * The call was cut off and cube-cos-api never recorded the switch, so the call
   * most likely never reached it.
   */
  | { phase: 'unrecorded'; target: string }

/**
 * Runs a set (`target` an FQDN) or a reset (`target` ''), and follows it through
 * `status`, which the caller refreshes while the phase is `switching`.
 */
export const useFqdnSwitch = (status: FqdnStatus | undefined) => {
  const { dataCenter } = useContext(DataCenterContext)

  const [state, setState] = useState<FqdnSwitchState>({ phase: 'idle' })

  const startSwitch = async (target: string) => {
    const previousId = status?.lastSwitch?.id
    setState({ phase: 'switching', target, cutOffAt: undefined, previousId })

    try {
      if (target) {
        await fqdnApi.setFqdn({
          dataCenter: dataCenter!.name,
          setFqdnRequest: { fqdn: target },
        })
      } else {
        await fqdnApi.resetFqdn({ dataCenter: dataCenter!.name })
      }
      setState({ phase: 'switched', target })
    } catch (error) {
      if (isCutOffWhileSwitching(error)) {
        setState({
          phase: 'switching',
          target,
          cutOffAt: Date.now(),
          previousId,
        })
        return
      }
      const message = parseErrorMessage(error) ?? ''
      if (isSwitchRefused(error)) {
        setState({ phase: 'refused', target, message })
        return
      }
      setState({
        phase: 'failed',
        target,
        message,
        output: getSwitchOutput(error),
      })
    }
  }

  // Once the call is cut off, the switch is done when GET /fqdn records its end.
  // The nodes cannot tell: they switch before the cluster-wide steps run, and
  // those can still fail. Before the cut, the call's own answer decides. There is
  // no limit on a recorded switch: it runs longer the more nodes there are, and
  // cube-cos-api records it as failed if it stops part way.
  useEffect(() => {
    if (state.phase !== 'switching' || !state.cutOffAt || !status) {
      return
    }
    const outcome = getSwitchOutcome(status, state.previousId)
    if (outcome?.state === 'succeeded') {
      setState({ phase: 'switched', target: state.target })
    } else if (outcome?.state === 'failed') {
      setState({
        phase: 'failed',
        target: state.target,
        message: outcome.message,
        output: outcome.output,
      })
    } else if (
      isSwitchUnrecorded(status, state.previousId) &&
      Date.now() - state.cutOffAt >= SWITCH_RECORD_TIMEOUT
    ) {
      setState({ phase: 'unrecorded', target: state.target })
    }
  }, [state, status])

  const dismiss = () => setState({ phase: 'idle' })

  return { state, startSwitch, dismiss }
}
