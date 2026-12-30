import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Node } from '@cube-frontend/api'
import { CubeButton, CubeStroke } from '@bigstack-oss/cube-ui'
import { MonochromeChevronRight } from '@bigstack-oss/cube-ui/icons'
import { HostWithRole, UpsertTuningsPayload } from '../../upsertTuningsUtils'
import { SpecEntry } from '../SpecEntry'
import { TuningsPreviousButton } from '../TuningsPreviousButton'
import { filterHosts } from './filterHosts'
import { HostFilter } from './HostFilter'
import { HostList } from './HostList'
import { useHostFilter } from './useHostFilter'
import { Board } from '../Board'

type SelectHostsProps = {
  isLoading: boolean
  payload: UpsertTuningsPayload
  hosts: Node[] | undefined
  onChange: (hosts: HostWithRole[]) => void
  onNextClick: () => void
}

export const SelectHosts = (props: SelectHostsProps) => {
  const {
    isLoading,
    payload: { selectedSpecName, value, selectedHosts },
    hosts: hostsFromApi,
    onChange,
    onNextClick,
  } = props

  const { t } = useTranslation()

  const selectedHostNames = useMemo<Set<string>>(() => {
    return new Set(selectedHosts.map((host) => host.name))
  }, [selectedHosts])

  const {
    filter,
    onKeywordChange,
    onKeywordClear,
    onRolesChange,
    onIpRangeChange,
    resetFilter,
  } = useHostFilter()

  const visibleHosts = useMemo<HostWithRole[]>(
    () => filterHosts(hostsFromApi, filter),
    [hostsFromApi, filter],
  )

  return (
    <Board>
      <SpecEntry
        specName={selectedSpecName!}
        valueLabel={t('maintenance.tunings.upsert.newValue')}
      >
        <p className="primary-body3 py-[9px]">{value!.toString()}</p>
      </SpecEntry>
      <CubeStroke type="dot" />
      <p className="primary-body3 text-functional-text">
        {t('maintenance.tunings.upsert.selectHostStepMessage')}
      </p>
      <HostFilter
        filter={filter}
        onKeywordChange={onKeywordChange}
        onKeywordClear={onKeywordClear}
        onRolesChange={onRolesChange}
        onIpRangeChange={onIpRangeChange}
        onClearClick={resetFilter}
      />
      <HostList
        isLoading={isLoading}
        visibleHosts={visibleHosts}
        selectedHosts={selectedHosts}
        selectedHostNames={selectedHostNames}
        onChange={onChange}
      />
      <CubeStroke type="dot" />
      <div className="flex items-center gap-x-4">
        <TuningsPreviousButton />
        <CubeButton
          usage="icon-right"
          Icon={MonochromeChevronRight}
          disabled={!selectedHosts.length}
          onClick={onNextClick}
        >
          {t('maintenance.tunings.upsert.next')}
        </CubeButton>
      </div>
    </Board>
  )
}
