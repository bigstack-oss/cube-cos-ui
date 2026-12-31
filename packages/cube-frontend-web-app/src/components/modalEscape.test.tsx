// @vitest-environment jsdom
import { CubeCheckbox, CubeInput, CubeRadioButton } from '@bigstack-oss/cube-ui'
import { CosModal } from '@cube-frontend/ui-library'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { I18nProvider } from '../i18n/I18nProvider'

afterEach(cleanup)

const renderModal = (children: ReactNode) => {
  const onCloseClick = vi.fn()
  render(
    <I18nProvider>
      <CosModal isOpen title="Nodes" onCloseClick={onCloseClick}>
        {children}
      </CosModal>
    </I18nProvider>,
  )
  return onCloseClick
}

describe('Escape in a modal', () => {
  it.each([
    ['checkbox', <CubeCheckbox label="node-1" onChange={() => {}} />],
    ['radio', <CubeRadioButton label="node-1" onChange={() => {}} />],
  ])('closes it when a %s has the focus', (role, control) => {
    const onCloseClick = renderModal(control)
    screen.getByRole(role).focus()
    expect(document.activeElement).toBe(screen.getByRole(role))

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
    expect(onCloseClick).toHaveBeenCalledOnce()
  })

  it('leaves a text field first, then closes it', () => {
    const onCloseClick = renderModal(<CubeInput label="Name" />)
    screen.getByRole('textbox').focus()

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
    expect(onCloseClick).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(document.body)

    fireEvent.keyDown(document.body, { key: 'Escape' })
    expect(onCloseClick).toHaveBeenCalledOnce()
  })
})
