// @vitest-environment jsdom
import { FqdnStatus } from '@cube-frontend/api'
import { respectTz } from '@cube-frontend/utils'
import { cleanup, render } from '@testing-library/react'
import dayjs from 'dayjs'
import { afterEach, describe, expect, it } from 'vitest'
import { FqdnOverview } from './FqdnOverview'

dayjs.extend(respectTz)

describe('FqdnOverview', () => {
  afterEach(cleanup)

  it('renders a certificate with null names', () => {
    const status = {
      fqdn: '',
      publicHost: '10.1.0.100',
      nodes: [],
      certificate: {
        subject: 'CN=cos',
        issuer: 'CN=ca',
        dnsNames: null,
        notBefore: '2026-12-01T00:00:00Z',
        notAfter: '2027-12-01T00:00:00Z',
        fingerprint: 'AB:CD',
      },
    } as unknown as FqdnStatus

    const { container } = render(<FqdnOverview status={status} />)
    expect(container.textContent).toContain('CN=cos')
  })
})
