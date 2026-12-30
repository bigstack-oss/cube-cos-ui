import { CubeButton, CubeStroke } from '@bigstack-oss/cube-ui'
import { MonochromeChevronRight } from '@bigstack-oss/cube-ui/icons'
import { CosCollapsiblePanelLayout } from '@cube-frontend/ui-library'
import {
  GetPredefinedEventFilterResponseDataInner,
  GetPredefinedEventsTypesEnum,
} from '@cube-frontend/api'
import {
  EventCategory,
  EventId,
  EventSeverity,
  TriggerAttribute,
  UpsertTriggersPayload,
  isEventsValid,
} from '../../upsertTriggersUtils'
import { AttributePanel } from './AttributePanel'
import { AttributeResultPanel } from './AttributeResultPanel'
import { isEmpty } from 'lodash'
import { useTranslation } from 'react-i18next'

type SelectEventsProps = {
  /**
   * @default false
   */
  isBuiltIn?: boolean
  isInitialDataLoading: boolean
  isMatchingEventsLoading: boolean
  isMaterialsLoading: boolean
  isAttributeChanged: boolean
  payload: UpsertTriggersPayload | undefined
  attribute: TriggerAttribute
  matchingEvents: GetPredefinedEventFilterResponseDataInner[]
  onAlertTypeSelect: (alertTypes: GetPredefinedEventsTypesEnum[]) => void
  onSeveritySelect: (severities: EventSeverity[]) => void
  onCategorySelect: (categories: EventCategory[]) => void
  onEventIdSelect: (eventIds: EventId[]) => void
  onNextClick: () => void
  onResetClick: () => void
}

export const SelectEvents = (props: SelectEventsProps) => {
  const {
    isBuiltIn = false,
    isInitialDataLoading,
    isMatchingEventsLoading,
    isMaterialsLoading,
    isAttributeChanged,
    payload,
    attribute,
    matchingEvents,
    onAlertTypeSelect,
    onSeveritySelect,
    onCategorySelect,
    onEventIdSelect,
    onNextClick,
    onResetClick,
  } = props

  const isValueValid =
    !!payload && isEventsValid(payload) && !isEmpty(matchingEvents)

  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-4">
      <CosCollapsiblePanelLayout>
        <CosCollapsiblePanelLayout.LeftPanel
          topic={t('events.triggers.upsert.addAttributes.title')}
        >
          <AttributePanel
            isBuiltIn={isBuiltIn}
            isInitialDataLoading={isInitialDataLoading}
            isMaterialsLoading={isMaterialsLoading}
            isAttributeChanged={isAttributeChanged}
            payload={payload}
            attribute={attribute}
            onAlertTypeSelect={onAlertTypeSelect}
            onSeveritySelect={onSeveritySelect}
            onCategorySelect={onCategorySelect}
            onEventIdSelect={onEventIdSelect}
            onResetClick={onResetClick}
          />
        </CosCollapsiblePanelLayout.LeftPanel>
        <CosCollapsiblePanelLayout.RightPanel
          topic={t('events.triggers.upsert.attributeResult.title')}
        >
          <AttributeResultPanel
            isMatchingEventsLoading={isMatchingEventsLoading}
            matchingEvents={matchingEvents ?? []}
          />
        </CosCollapsiblePanelLayout.RightPanel>
      </CosCollapsiblePanelLayout>
      <CubeStroke type="dot" />
      <CubeButton
        className="self-start"
        usage="icon-right"
        Icon={MonochromeChevronRight}
        disabled={isInitialDataLoading || !isValueValid}
        onClick={onNextClick}
      >
        {t('events.triggers.upsert.next')}
      </CubeButton>
    </div>
  )
}
