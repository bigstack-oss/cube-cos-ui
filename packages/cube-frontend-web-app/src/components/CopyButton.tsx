import { CubeButton, CubeTooltip } from '@bigstack-oss/cube-ui'
import { MonochromeCopy } from '@bigstack-oss/cube-ui/icons'
import { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'

export type CopyButtonProps = {
  copyContent: string
  onMouseEnter?: (e: MouseEvent<HTMLElement>) => void
  onMouseLeave?: (e: MouseEvent<HTMLElement>) => void
  onClick?: (e: MouseEvent<HTMLElement>) => void
}

export const CopyButton = (props: CopyButtonProps) => {
  const { copyContent: copyText, onClick: onClickProp, ...restProps } = props

  const { t } = useTranslation()

  const onClick = (e: MouseEvent<HTMLElement>): void => {
    navigator.clipboard.writeText(copyText)
    onClickProp?.(e)
  }

  return (
    <CubeTooltip clickContent={{ message: t('common.action.copied') }}>
      <CubeButton
        usage="icon-only"
        type="ghost"
        size="sm"
        Icon={MonochromeCopy}
        aria-label={t('common.action.copy')}
        {...restProps}
        disabled={!copyText}
        onClick={onClick}
      />
    </CubeTooltip>
  )
}
