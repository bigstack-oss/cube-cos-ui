// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n/i18n'
import { I18nProvider } from '../i18n/I18nProvider'
import { CopyButton } from './CopyButton'

afterEach(async () => {
  cleanup()
  vi.unstubAllGlobals()
  await act(() => i18n.changeLanguage('en-US'))
})

describe('CopyButton', () => {
  it.each([
    ['en-US', 'Copied'],
    ['zh-TW', '已複製'],
  ])('copies the text and says so in %s', async (language, message) => {
    const writeText = vi.fn()
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
    await act(() => i18n.changeLanguage(language))
    render(
      <I18nProvider>
        <CopyButton copyContent="node-1" />
      </I18nProvider>,
    )

    fireEvent.click(screen.getByRole('button'))
    expect(writeText).toHaveBeenCalledWith('node-1')
    expect(screen.getByRole('tooltip').textContent).toBe(message)
  })
})
