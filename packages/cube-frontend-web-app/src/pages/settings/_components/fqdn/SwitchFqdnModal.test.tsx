// @vitest-environment jsdom
import { FqdnStatus } from '@cube-frontend/api'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { SwitchFqdnModal } from './SwitchFqdnModal'

const INVALID = 'settings.fqdn.setModal.invalid'

const status: FqdnStatus = { fqdn: '', publicHost: '10.1.0.100', nodes: [] }

const renderSetModal = () => {
  const onConfirm = vi.fn()
  render(
    <SwitchFqdnModal
      mode="set"
      status={status}
      onCloseClick={vi.fn()}
      onConfirm={onConfirm}
    />,
  )
  return {
    onConfirm,
    enter: (value: string) =>
      fireEvent.change(screen.getByRole('textbox'), { target: { value } }),
    confirm: screen.getByRole<HTMLButtonElement>('button', {
      name: 'settings.fqdn.setModal.confirm',
    }),
  }
}

describe('SwitchFqdnModal', () => {
  afterEach(cleanup)

  it('shows no error before anything is entered', () => {
    const { confirm } = renderSetModal()
    expect(confirm.disabled).toBe(true)
    expect(screen.queryByText(INVALID)).toBeNull()
  })

  it('refuses a malformed name before Confirm', () => {
    const { confirm, enter } = renderSetModal()
    enter('https://cos.example.com/')
    expect(confirm.disabled).toBe(true)
    expect(screen.queryByText(INVALID)).not.toBeNull()
  })

  it('confirms the name as cube-cos-api reads it', () => {
    const { confirm, enter, onConfirm } = renderSetModal()
    enter(' COS.example.com ')
    expect(screen.queryByText(INVALID)).toBeNull()
    fireEvent.click(confirm)
    expect(onConfirm).toHaveBeenCalledWith('cos.example.com')
  })
})
