import { GetHealthsResponseData } from '@cube-frontend/api'

/**
 * The health summary, or `undefined` while cube-cos-api has none yet. Just after
 * cube-cos-api starts, as after an FQDN switch, GET /healths answers 200 with
 * `services: null` and no `overall` until its first check.
 */
export const toHealthSummary = (
  data: GetHealthsResponseData | undefined,
): GetHealthsResponseData | undefined => {
  return data?.overall && Array.isArray(data.services) ? data : undefined
}
