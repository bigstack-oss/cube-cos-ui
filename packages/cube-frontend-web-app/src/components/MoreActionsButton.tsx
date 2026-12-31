import { MonochromeOverflowMenuHorizontal } from '@bigstack-oss/cube-ui/icons'
import { ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'

/**
 * The "..." button that opens a `CubeOverflowMenu`. Use it as the menu's
 * `triggerElement`: the menu passes it the props it needs.
 */
export const MoreActionsButton = (props: ComponentProps<'button'>) => {
  const { t } = useTranslation()

  return (
    <button
      type="button"
      className="block"
      aria-label={t('common.action.more')}
      {...props}
    >
      <MonochromeOverflowMenuHorizontal className="icon-md" />
    </button>
  )
}
