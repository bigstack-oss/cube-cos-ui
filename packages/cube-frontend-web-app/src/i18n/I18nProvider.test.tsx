// @vitest-environment jsdom
import { CubePasswordInput } from '@bigstack-oss/cube-ui'
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import i18n from './i18n'
import { I18nProvider } from './I18nProvider'

afterEach(async () => {
  cleanup()
  await i18n.changeLanguage('en-US')
})

describe('I18nProvider', () => {
  it("shows cube-ui's own text in the app's language, and follows a switch", async () => {
    await i18n.changeLanguage('en-US')
    render(
      <I18nProvider>
        <CubePasswordInput />
      </I18nProvider>,
    )
    expect(screen.getByRole('button', { name: 'Show Password' })).toBeTruthy()

    await act(() => i18n.changeLanguage('zh-TW'))
    expect(screen.getByRole('button', { name: '顯示密碼' })).toBeTruthy()
  })
})
