import {
  FqdnCertificate,
  FqdnStatus,
  FqdnSwitchStateEnum,
  NodeRole,
} from '@cube-frontend/api'
import { HttpStatusCode, isAxiosError } from 'axios'
import dayjs, { Dayjs } from 'dayjs'
import { isCosApiResponse } from '@cube-frontend/web-app/hooks/useCosRequest/cosRequestUtils'

/**
 * A certificate this close to its end is shown as expiring.
 */
export const CERTIFICATE_EXPIRING_DAYS = 30

export type CertificateExpiryStatus = 'expired' | 'expiring' | 'valid'

export const getCertificateExpiryStatus = (
  notAfter: string,
  now: Dayjs = dayjs(),
): CertificateExpiryStatus => {
  const end = dayjs(notAfter)
  if (!end.isAfter(now)) {
    return 'expired'
  }
  if (end.diff(now, 'day', true) <= CERTIFICATE_EXPIRING_DAYS) {
    return 'expiring'
  }
  return 'valid'
}

/**
 * The names a certificate covers. cube-cos-api would encode a missing list as
 * null, whatever the type says.
 */
export const getDnsNames = (certificate: FqdnCertificate): string[] => {
  return certificate.dnsNames ?? []
}

/**
 * The name a set most likely wants: the certificate's first name that is not a
 * wildcard.
 */
export const suggestFqdn = (certificate: FqdnCertificate | undefined) => {
  if (!certificate) return ''
  return getDnsNames(certificate).find((name) => !name.startsWith('*.')) ?? ''
}

/**
 * Trims and lowercases a name, as cube-cos-api does before it checks one.
 */
export const normalizeFqdn = (name: string) => name.trim().toLowerCase()

// The pattern cube-cos-api checks a name with: at least two labels, the last one
// starting with a letter, so an IP address does not pass for a name.
const FQDN_PATTERN =
  /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]([a-z0-9-]{0,61}[a-z0-9])?$/

const FQDN_MAX_LENGTH = 253

/**
 * Whether cube-cos-api would take `name`, already normalized, as an FQDN.
 */
export const isValidFqdn = (name: string) => {
  return name.length <= FQDN_MAX_LENGTH && FQDN_PATTERN.test(name)
}

export const toWebUiUrl = (host: string) => `https://${host}/`

export type SwitchProgress = {
  switched: number
  total: number
}

/**
 * How many nodes carry `target` (an FQDN, or '' for the control VIP). A node
 * that could not be asked has not switched as far as this page can tell.
 */
export const getSwitchProgress = (
  status: FqdnStatus,
  target: string,
): SwitchProgress => {
  const switched = status.nodes.filter(
    (node) => !node.error && (node.fqdn ?? '') === target,
  ).length
  return { switched, total: status.nodes.length }
}

export const isSwitchComplete = (progress: SwitchProgress) => {
  return progress.total > 0 && progress.switched === progress.total
}

export type SwitchOutcome =
  | { state: 'succeeded' }
  | { state: 'failed'; message: string; output?: string }

/**
 * How a switch ended, from the cluster's last switch that GET /fqdn records. The
 * record is this page's switch once its id differs from the one the page saw
 * before starting it. Undefined while that switch runs, or before it is recorded.
 */
export const getSwitchOutcome = (
  status: FqdnStatus,
  previousId: string | undefined,
): SwitchOutcome | undefined => {
  const last = status.lastSwitch
  if (!last || last.id === previousId) {
    return undefined
  }
  if (last.state === FqdnSwitchStateEnum.Succeeded) {
    return { state: 'succeeded' }
  }
  if (last.state === FqdnSwitchStateEnum.Failed) {
    return {
      state: 'failed',
      message: last.message ?? '',
      output: last.output || undefined,
    }
  }
  return undefined
}

/**
 * How long after a cut-off call the page still waits for cube-cos-api to record
 * the switch. It records one within seconds of the call, once its checks pass.
 */
export const SWITCH_RECORD_TIMEOUT = 60 * 1000

/**
 * Whether GET /fqdn still answers with the last switch from before this one. An
 * answer without any, where there was one, only means the record was not read.
 */
export const isSwitchUnrecorded = (
  status: FqdnStatus,
  previousId: string | undefined,
) => {
  return status.lastSwitch?.id === previousId
}

/**
 * A set or reset runs for minutes. haproxy ends a call it has waited on for a
 * minute (504), and the switch restarts the services in front of cube-cos-api
 * (502, 503, or no answer at all), while the switch goes on on the node. Only an
 * answer from cube-cos-api itself is a refusal or a failure.
 */
export const isCutOffWhileSwitching = (error: unknown) => {
  if (!isAxiosError(error)) {
    return false
  }
  if (isCosApiResponse(error.response)) {
    return false
  }
  const status = error.response?.status
  return (
    status === undefined ||
    status === HttpStatusCode.BadGateway ||
    status === HttpStatusCode.ServiceUnavailable ||
    status === HttpStatusCode.GatewayTimeout
  )
}

/**
 * cube-cos-api checks a set or reset before it changes anything, and answers 4xx
 * when it refuses one. A switch that stops part way answers 500.
 */
export const isSwitchRefused = (error: unknown) => {
  if (!isAxiosError(error) || !isCosApiResponse(error.response)) {
    return false
  }
  const { status } = error.response
  return (
    status >= HttpStatusCode.BadRequest &&
    status < HttpStatusCode.InternalServerError
  )
}

/**
 * The step log of a set or reset that stopped part way.
 */
export const getSwitchOutput = (error: unknown): string | undefined => {
  if (!isAxiosError(error) || !isCosApiResponse(error.response)) {
    return undefined
  }
  const data = error.response.data.data as { output?: unknown } | undefined
  return typeof data?.output === 'string' && data.output
    ? data.output
    : undefined
}

export const isNodeRole = (role: string): role is NodeRole => {
  return (Object.values(NodeRole) as string[]).includes(role)
}

export const isForbidden = (error: unknown) => {
  return (
    isAxiosError(error) && error.response?.status === HttpStatusCode.Forbidden
  )
}

/**
 * Where a node's browser-facing listeners take their certificate from.
 */
export const INSTALLED_CERTIFICATE_DIR = '/etc/cube/certs'

/**
 * The CLI command that prints the same status on a control node. It is passed
 * to the translation as a parameter so it is never translated.
 */
export const FQDN_STATUS_COMMAND = 'cluster > fqdn show'
