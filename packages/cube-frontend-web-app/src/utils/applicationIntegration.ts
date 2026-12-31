import {
  ColoredCeph,
  ColoredKeycloak,
  ColoredOpenstack,
  ColoredRancher,
} from '@bigstack-oss/cube-ui/icons'

export const applicationIntegrationUIData = {
  keycloak: {
    Icon: ColoredKeycloak,
    displayName: 'Keycloak',
  },
  ceph: {
    Icon: ColoredCeph,
    displayName: 'Ceph',
  },
  openstack: {
    Icon: ColoredOpenstack,
    displayName: 'OpenStack',
  },
  rancher: {
    Icon: ColoredRancher,
    displayName: 'Rancher',
  },
} as const

export type ApplicationIntegrationKey =
  keyof typeof applicationIntegrationUIData
