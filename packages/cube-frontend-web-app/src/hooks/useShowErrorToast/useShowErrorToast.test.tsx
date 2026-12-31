// @vitest-environment jsdom
import { CubeToastProvider } from '@bigstack-oss/cube-ui'
import { DataCenter } from '@cube-frontend/api'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { I18nProvider } from '../../i18n/I18nProvider'
import { useShowErrorToast } from './useShowErrorToast'

afterEach(cleanup)

const FailButton = () => {
  const showErrorToast = useShowErrorToast()
  return (
    <button onClick={() => showErrorToast(new Error('No space left'))}>
      Fail
    </button>
  )
}

it('shows the error in a toast that the user can close', () => {
  render(
    <I18nProvider>
      <DataCenterContext.Provider
        value={{
          dataCenter: { utcTimeZone: '+08:00' } as DataCenter,
          fetchDataCenters: undefined,
          isLoading: false,
        }}
      >
        <CubeToastProvider>
          <FailButton />
        </CubeToastProvider>
      </DataCenterContext.Provider>
    </I18nProvider>,
  )

  fireEvent.click(screen.getByRole('button', { name: 'Fail' }))
  expect(screen.getByText('No space left')).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(screen.queryByText('No space left')).toBeNull()
})
