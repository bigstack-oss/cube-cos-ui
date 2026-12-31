import { useTranslation } from 'react-i18next'
import {
  MonochromeDelete,
  MonochromeEdit,
  MonochromeSend,
} from '@bigstack-oss/cube-ui/icons'
import { IconActionButton } from '@cube-frontend/web-app/components/IconActionButton/IconActionButton'
import { SlackChannelRow } from '../slackChannelsUtils'

type NonEditingActionsProps = {
  row: SlackChannelRow
  callbacks: NonEditingActionCallbacks
}

export type NonEditingActionCallbacks = {
  onEditClick: (rowId: string) => void
  onTryClick: (rowId: string) => Promise<void>
  onDeleteClick: (rowId: string) => void
}

export const NonEditingActions = (props: NonEditingActionsProps) => {
  const {
    row,
    callbacks: { onEditClick, onTryClick, onDeleteClick },
  } = props

  const { isTrying, isDeleting } = row

  const { t } = useTranslation()

  return (
    <div className="flex items-center justify-end gap-x-4">
      <IconActionButton
        Icon={MonochromeEdit}
        disabled={isTrying || isDeleting}
        onClick={() => onEditClick(row.id)}
      />
      <IconActionButton
        Icon={MonochromeSend}
        isLoading={isTrying}
        hoverMessage={t('settings.slackChannels.sendTestMessage')}
        disabled={isDeleting}
        onClick={() => onTryClick(row.id)}
      />
      <IconActionButton
        Icon={MonochromeDelete}
        isLoading={isDeleting}
        disabled={isTrying}
        onClick={() => onDeleteClick(row.id)}
      />
    </div>
  )
}
