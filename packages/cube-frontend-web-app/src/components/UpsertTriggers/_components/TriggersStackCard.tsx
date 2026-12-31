import { uniqueId } from 'lodash'
import { useTranslation } from 'react-i18next'
import { CubeButton, CubeTag } from '@bigstack-oss/cube-ui'
import { MonochromeEdit, MonochromeDelete } from '@bigstack-oss/cube-ui/icons'
import { CosStackCard } from '@cube-frontend/ui-library'

type TriggersStackCardProps = {
  title: string
  tags: string[]
  /**
   * @default false
   */
  actionsDisabled?: boolean
  onEditClick: () => void
  onRemoveClick: () => void
}

export const TriggersStackCard = (props: TriggersStackCardProps) => {
  const {
    title,
    tags,
    actionsDisabled = false,
    onEditClick,
    onRemoveClick,
  } = props

  const { t } = useTranslation()

  return (
    <div className="flex items-center gap-4">
      <div className="grow">
        <CosStackCard title={title}>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <CubeTag key={uniqueId(tag)} color="color-3" variant="stroke">
                {tag}
              </CubeTag>
            ))}
          </div>
        </CosStackCard>
      </div>
      <div className="flex items-center">
        <CubeButton
          type="ghost"
          usage="icon-only"
          Icon={MonochromeEdit}
          aria-label={t('common.action.edit')}
          onClick={onEditClick}
          disabled={actionsDisabled}
        />
        <CubeButton
          type="ghost"
          usage="icon-only"
          Icon={MonochromeDelete}
          aria-label={t('common.action.delete')}
          onClick={onRemoveClick}
          disabled={actionsDisabled}
        />
      </div>
    </div>
  )
}
