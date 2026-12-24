// @vitest-environment jsdom
import { DataCenter, GetHealthsResponseData } from '@cube-frontend/api'
import { act, cleanup, render, waitFor } from '@testing-library/react'
import { PropsWithChildren } from 'react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { healthApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { HealthCheck } from './HealthCheck'

vi.mock('@cube-frontend/web-app/api/cosApi', () => ({
  healthApi: { getHealths: vi.fn(), repairAllModulesHealth: vi.fn() },
}))
vi.mock('@cube-frontend/web-app/hooks/usePolling', () => ({
  usePolling: () => ({ startPolling: vi.fn(), stopPolling: vi.fn() }),
}))

const wrapper = ({ children }: PropsWithChildren) => (
  <MemoryRouter>
    <DataCenterContext.Provider
      value={{
        dataCenter: { name: 'dc1', utcTimeZone: '+00:00' } as DataCenter,
        fetchDataCenters: undefined,
        isLoading: false,
      }}
    >
      {children}
    </DataCenterContext.Provider>
  </MemoryRouter>
)

describe('HealthCheck', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  // Just after cube-cos-api starts, as after an FQDN switch, GET /healths answers
  // 200 with no overall status until its first check.
  it('renders an answer from before the first check', async () => {
    const empty = { services: null } as unknown as GetHealthsResponseData
    vi.mocked(healthApi.getHealths).mockResolvedValue({
      data: { code: 200, msg: '', status: 'ok', data: empty },
    } as never)

    const { container } = render(<HealthCheck />, { wrapper })

    await waitFor(() => expect(healthApi.getHealths).toHaveBeenCalled())
    // Let the answer render: a crash there unmounts the panel.
    await act(() => new Promise((resolve) => setTimeout(resolve, 50)))
    expect(container.textContent).toContain('home.health.healthCheck')
  })
})
