// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { I18nProvider } from '../../../../i18n/I18nProvider'
import { TriggerRow } from '../utils'
import { TriggersStatusToggle } from './TriggersStatusToggle'

afterEach(cleanup)

describe('TriggersStatusToggle', () => {
  it('is a named switch that shows the status and reports a click', () => {
    const onChange = vi.fn()
    const row = {
      name: 'cpu',
      enabled: true,
      isProcessing: false,
      response: { types: ['email'] },
    } as unknown as TriggerRow
    render(
      <I18nProvider>
        <TriggersStatusToggle row={row} onChange={onChange} />
      </I18nProvider>,
    )

    const toggle = screen.getByRole('switch', { name: 'Status' })
    expect(toggle.getAttribute('aria-checked')).toBe('true')

    fireEvent.click(toggle)
    expect(onChange).toHaveBeenCalledWith('cpu')
  })
})
