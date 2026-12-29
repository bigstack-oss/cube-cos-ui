// @vitest-environment jsdom
import { DataCenter, FqdnStatus, FqdnSwitch } from '@cube-frontend/api'
import { act, cleanup, renderHook } from '@testing-library/react'
import { AxiosError, AxiosHeaders, AxiosResponse } from 'axios'
import { PropsWithChildren } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fqdnApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { useFqdnSwitch } from './useFqdnSwitch'

vi.mock('@cube-frontend/web-app/api/cosApi', () => ({
  fqdnApi: { setFqdn: vi.fn(), resetFqdn: vi.fn() },
}))

const wrapper = ({ children }: PropsWithChildren) => (
  <DataCenterContext.Provider
    value={{
      dataCenter: { name: 'dc1', utcTimeZone: '+00:00' } as DataCenter,
      fetchDataCenters: undefined,
      isLoading: false,
    }}
  >
    {children}
  </DataCenterContext.Provider>
)

const badGateway = () =>
  new AxiosError('bad gateway', 'ERR', undefined, undefined, {
    status: 502,
    data: '<html></html>',
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() },
  } as AxiosResponse)

// Every call returns a new object, as every answer of GET /fqdn does.
const statusWith = (lastSwitch?: Partial<FqdnSwitch>): FqdnStatus => ({
  fqdn: '',
  publicHost: '10.1.0.100',
  nodes: [{ hostname: 'cc1' }],
  lastSwitch: lastSwitch && {
    id: 'a1',
    fqdn: '',
    node: 'cc1',
    state: 'succeeded',
    startedAt: '2026-12-23T09:52:31Z',
    ...lastSwitch,
  },
})

const startCutOffSwitch = async (before: FqdnStatus) => {
  vi.mocked(fqdnApi.setFqdn).mockRejectedValue(badGateway())
  const { result, rerender } = renderHook(
    ({ status }: { status: FqdnStatus }) => useFqdnSwitch(status),
    { wrapper, initialProps: { status: before } },
  )
  await act(() => result.current.startSwitch('cos.example.com'))
  const answerAfter = (ms: number, status: FqdnStatus) => {
    act(() => {
      vi.advanceTimersByTime(ms)
    })
    rerender({ status })
    return result.current.state.phase
  }
  return { result, answerAfter }
}

describe('useFqdnSwitch after a cut-off call', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  it.each([
    { name: 'the last switch is still the one before', id: 'a1' },
    { name: 'there has never been a switch', id: undefined },
  ])('stops waiting after a minute when $name', async ({ id }) => {
    const same = () => statusWith(id ? { id } : undefined)
    const { result, answerAfter } = await startCutOffSwitch(same())

    expect(answerAfter(55_000, same())).toBe('switching')
    expect(answerAfter(5_000, same())).toBe('unrecorded')

    act(() => result.current.dismiss())
    expect(result.current.state.phase).toBe('idle')
  })

  it('keeps waiting while GET /fqdn does not answer', async () => {
    const { result } = await startCutOffSwitch(statusWith({}))
    act(() => {
      vi.advanceTimersByTime(10 * 60_000)
    })
    expect(result.current.state.phase).toBe('switching')
  })

  it('follows a recorded switch for as long as it runs', async () => {
    const { answerAfter } = await startCutOffSwitch(statusWith({}))
    const running = () => statusWith({ id: 'b2', state: 'running' })

    expect(answerAfter(5_000, running())).toBe('switching')
    expect(answerAfter(30 * 60_000, running())).toBe('switching')
    expect(
      answerAfter(5_000, statusWith({ id: 'b2', state: 'succeeded' })),
    ).toBe('switched')
  })

  // cube-cos-api leaves the last switch out when it cannot read the record.
  it('keeps waiting when an answer has no last switch', async () => {
    const { answerAfter } = await startCutOffSwitch(statusWith({}))
    expect(answerAfter(10 * 60_000, statusWith())).toBe('switching')
  })
})
