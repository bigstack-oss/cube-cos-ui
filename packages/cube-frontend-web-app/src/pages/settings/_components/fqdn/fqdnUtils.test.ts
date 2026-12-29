import {
  FqdnCertificate,
  FqdnNode,
  FqdnStatus,
  FqdnSwitch,
} from '@cube-frontend/api'
import { AxiosError, AxiosHeaders, AxiosResponse } from 'axios'
import dayjs from 'dayjs'
import { describe, expect, it } from 'vitest'
import {
  getCertificateExpiryStatus,
  getSwitchOutcome,
  getSwitchOutput,
  getSwitchProgress,
  isCutOffWhileSwitching,
  isForbidden,
  isNodeRole,
  isSwitchComplete,
  isSwitchRefused,
  isValidFqdn,
  normalizeFqdn,
  suggestFqdn,
} from './fqdnUtils'

const now = dayjs('2026-12-21T00:00:00Z')

const axiosError = (status?: number, data?: unknown): AxiosError => {
  const response =
    status === undefined
      ? undefined
      : ({
          status,
          data,
          statusText: '',
          headers: {},
          config: { headers: new AxiosHeaders() },
        } as AxiosResponse)
  return new AxiosError('request failed', 'ERR', undefined, undefined, response)
}

const cosBody = (code: number, msg: string, data?: unknown) => ({
  code,
  msg,
  status: 'error',
  data,
})

const statusWith = (nodes: Partial<FqdnNode>[]): FqdnStatus => ({
  fqdn: '',
  publicHost: '10.1.0.100',
  nodes: nodes.map((node, i) => ({ hostname: `cc${i + 1}`, ...node })),
})

describe('getCertificateExpiryStatus', () => {
  it.each([
    {
      name: 'expired yesterday',
      notAfter: '2026-12-20T00:00:00Z',
      want: 'expired',
    },
    { name: 'ends now', notAfter: '2026-12-21T00:00:00Z', want: 'expired' },
    {
      name: 'ends in 30 days',
      notAfter: '2027-01-20T00:00:00Z',
      want: 'expiring',
    },
    {
      name: 'ends in 31 days',
      notAfter: '2027-01-21T00:00:00Z',
      want: 'valid',
    },
  ])('$name', ({ notAfter, want }) => {
    expect(getCertificateExpiryStatus(notAfter, now)).toBe(want)
  })
})

describe('suggestFqdn', () => {
  it('takes the first name that is not a wildcard', () => {
    expect(
      suggestFqdn({
        subject: 'CN=*.example.com',
        issuer: 'CN=ca',
        dnsNames: ['*.example.com', 'cos.example.com', 'other.example.com'],
        notBefore: '',
        notAfter: '',
        fingerprint: '',
      }),
    ).toBe('cos.example.com')
  })

  it('suggests nothing without a certificate', () => {
    expect(suggestFqdn(undefined)).toBe('')
  })

  it('suggests nothing when the certificate has null names', () => {
    const certificate = { subject: 'CN=cos', dnsNames: null }
    expect(suggestFqdn(certificate as unknown as FqdnCertificate)).toBe('')
  })
})

describe('isValidFqdn', () => {
  it.each([
    'cos.example.com',
    ' COS.Example.com ',
    'a-1.b2.example',
    `${'a'.repeat(63)}.example.com`,
  ])('takes %j', (name) => {
    expect(isValidFqdn(normalizeFqdn(name))).toBe(true)
  })

  it.each([
    '',
    'cos',
    'https://cos.example.com/',
    'cos.example.com/',
    'cos.example.com:443',
    'cos example.com',
    '*.example.com',
    'cos..example.com',
    'cos.example.com.',
    '-cos.example.com',
    'cos_1.example.com',
    '10.32.150.120',
    '::1',
    `${'a'.repeat(64)}.example.com`,
    `${'a.'.repeat(126)}com`,
  ])('refuses %j', (name) => {
    expect(isValidFqdn(normalizeFqdn(name))).toBe(false)
  })
})

describe('isSwitchRefused', () => {
  it.each([
    { status: 400, want: true },
    { status: 409, want: true },
    { status: 500, want: false },
  ])('is $want for a $status from cube-cos-api', ({ status, want }) => {
    expect(isSwitchRefused(axiosError(status, cosBody(status, 'no')))).toBe(
      want,
    )
  })

  it('is false for an answer that is not from cube-cos-api', () => {
    expect(isSwitchRefused(axiosError(404, '<html></html>'))).toBe(false)
    expect(isSwitchRefused(axiosError())).toBe(false)
  })
})

describe('getSwitchProgress', () => {
  it('counts the nodes that carry the target', () => {
    const status = statusWith([
      { fqdn: 'cos.example.com' },
      { fqdn: '' },
      { fqdn: 'cos.example.com' },
    ])
    expect(getSwitchProgress(status, 'cos.example.com')).toEqual({
      switched: 2,
      total: 3,
    })
  })

  it('counts a node without an FQDN as back on the VIP', () => {
    const status = statusWith([{ fqdn: '' }, {}])
    expect(isSwitchComplete(getSwitchProgress(status, ''))).toBe(true)
  })

  it('does not count a node that could not be asked', () => {
    const status = statusWith([{ fqdn: 'cos.example.com' }, { error: 'down' }])
    expect(isSwitchComplete(getSwitchProgress(status, 'cos.example.com'))).toBe(
      false,
    )
  })

  it('is not complete without nodes', () => {
    expect(isSwitchComplete({ switched: 0, total: 0 })).toBe(false)
  })
})

describe('getSwitchOutcome', () => {
  const withSwitch = (lastSwitch?: Partial<FqdnSwitch>): FqdnStatus => ({
    ...statusWith([{ fqdn: 'cos.example.com' }]),
    lastSwitch: lastSwitch && {
      id: 'b7add9e8',
      fqdn: 'cos.example.com',
      node: 'cc1',
      state: 'running',
      startedAt: '2026-12-23T09:52:31Z',
      ...lastSwitch,
    },
  })

  it('waits while the record is the one seen before the switch', () => {
    expect(
      getSwitchOutcome(withSwitch({ id: 'a1', state: 'failed' }), 'a1'),
    ).toBe(undefined)
    expect(getSwitchOutcome(withSwitch(), 'a1')).toBe(undefined)
  })

  it('waits while the switch runs', () => {
    expect(getSwitchOutcome(withSwitch({}), 'a1')).toBe(undefined)
  })

  it('ends with the switch', () => {
    expect(getSwitchOutcome(withSwitch({ state: 'succeeded' }), 'a1')).toEqual({
      state: 'succeeded',
    })
  })

  it('carries why a switch failed and its step log', () => {
    const status = withSwitch({
      state: 'failed',
      message: 'the cluster-wide part failed: failed: rancher server url',
      output: 'fqdn: cc1 committed',
    })
    expect(getSwitchOutcome(status, undefined)).toEqual({
      state: 'failed',
      message: 'the cluster-wide part failed: failed: rancher server url',
      output: 'fqdn: cc1 committed',
    })
  })
})

describe('isCutOffWhileSwitching', () => {
  it.each([
    { name: 'no answer', error: axiosError(), want: true },
    { name: 'haproxy timeout', error: axiosError(504, '<html>'), want: true },
    { name: 'bad gateway', error: axiosError(502, '<html>'), want: true },
    {
      name: 'service unavailable',
      error: axiosError(503, '<html>'),
      want: true,
    },
    {
      name: 'a refusal from cube-cos-api',
      error: axiosError(409, cosBody(409, 'node cc2 is down')),
      want: false,
    },
    {
      name: 'cube-cos-api unavailable',
      error: axiosError(503, cosBody(503, 'unavailable')),
      want: false,
    },
    { name: 'not a request error', error: new Error('boom'), want: false },
  ])('$name', ({ error, want }) => {
    expect(isCutOffWhileSwitching(error)).toBe(want)
  })
})

describe('getSwitchOutput', () => {
  it('reads the step log of a failed switch', () => {
    const error = axiosError(
      500,
      cosBody(500, 'failed', {
        fqdn: 'cos.example.com',
        output: 'fqdn: cc1 committed',
      }),
    )
    expect(getSwitchOutput(error)).toBe('fqdn: cc1 committed')
  })

  it('has none for a refusal before any step', () => {
    expect(getSwitchOutput(axiosError(400, cosBody(400, 'bad', null)))).toBe(
      undefined,
    )
  })
})

describe('isForbidden', () => {
  it('is true for a 403', () => {
    expect(
      isForbidden(axiosError(403, cosBody(403, 'only cluster admins'))),
    ).toBe(true)
  })

  it('is false for other errors', () => {
    expect(isForbidden(axiosError(500, cosBody(500, 'x')))).toBe(false)
  })
})

describe('isNodeRole', () => {
  it.each(['control-converged', 'control', 'compute', 'edge-core'])(
    'is true for %s',
    (role) => {
      expect(isNodeRole(role)).toBe(true)
    },
  )

  it('is false for a role the UI has no label for', () => {
    expect(isNodeRole('gpu')).toBe(false)
  })
})
