// @vitest-environment jsdom
import { DataCenter } from '@cube-frontend/api'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { PropsWithChildren } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fqdnApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { InstallCertificateModal } from './InstallCertificateModal'

vi.mock('@cube-frontend/web-app/api/cosApi', () => ({
  fqdnApi: { installFqdnCertificate: vi.fn() },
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

const pem = (name: string) => ({ name, text: async () => name }) as File

describe('InstallCertificateModal', () => {
  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  it('stays open while an install runs', async () => {
    let endInstall: (error: Error) => void = () => undefined
    vi.mocked(fqdnApi.installFqdnCertificate).mockReturnValue(
      new Promise((_, reject) => {
        endInstall = reject
      }),
    )
    const onCloseClick = vi.fn()
    render(
      <InstallCertificateModal
        isOpen
        onCloseClick={onCloseClick}
        onInstalled={vi.fn()}
      />,
      { wrapper },
    )
    document
      .querySelectorAll('input[type="file"]')
      .forEach((input, i) =>
        fireEvent.change(input, { target: { files: [pem(`${i}.pem`)] } }),
      )
    // The X is the first button of the modal, and the backdrop comes before it.
    const [closeIcon] = screen.getAllByRole('button')
    const backdrop = document.querySelector('.fixed')!

    await act(async () => {
      fireEvent.click(screen.getByText('settings.fqdn.installModal.install'))
    })
    expect(fqdnApi.installFqdnCertificate).toHaveBeenCalledTimes(1)
    fireEvent.click(closeIcon)
    fireEvent.click(backdrop)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onCloseClick).not.toHaveBeenCalled()

    await act(async () => endInstall(new Error('refused')))
    fireEvent.click(backdrop)
    expect(onCloseClick).toHaveBeenCalledTimes(1)
    fireEvent.click(closeIcon)
    expect(onCloseClick).toHaveBeenCalledTimes(2)
  })
})
