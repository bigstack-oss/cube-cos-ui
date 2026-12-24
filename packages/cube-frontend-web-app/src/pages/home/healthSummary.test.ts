import {
  GetHealthsResponseData,
  GetHealthsResponseDataOverallStatusCurrentEnum,
} from '@cube-frontend/api'
import { describe, expect, it } from 'vitest'
import { toHealthSummary } from './healthSummary'

const summary: GetHealthsResponseData = {
  overall: {
    status: {
      current: GetHealthsResponseDataOverallStatusCurrentEnum.Ok,
      isFixing: false,
    },
  },
  services: [],
}

describe('toHealthSummary', () => {
  it('takes a summary with the overall status and the services', () => {
    expect(toHealthSummary(summary)).toBe(summary)
  })

  // What GET /healths answers just after cube-cos-api starts.
  it('has none before the first check', () => {
    const empty = { services: null } as unknown as GetHealthsResponseData
    expect(toHealthSummary(empty)).toBeUndefined()
  })

  it('has none without an answer', () => {
    expect(toHealthSummary(undefined)).toBeUndefined()
  })
})
