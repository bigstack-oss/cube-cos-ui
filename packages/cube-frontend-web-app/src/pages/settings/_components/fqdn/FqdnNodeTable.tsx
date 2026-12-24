import { useTranslation } from 'react-i18next'
import { FqdnNode } from '@cube-frontend/api'
import { CosTableRow, GetCosBasicTable } from '@cube-frontend/ui-library'
import { INSTALLED_CERTIFICATE_DIR, isNodeRole } from './fqdnUtils'

type FqdnNodeRow = FqdnNode & CosTableRow

const FqdnNodeBasicTable = GetCosBasicTable<FqdnNodeRow>()

export type FqdnNodeTableProps = {
  nodes: FqdnNode[]
}

export const FqdnNodeTable = (props: FqdnNodeTableProps) => {
  const { nodes } = props

  const { t } = useTranslation()

  const rows = nodes.map((node) => ({ id: node.hostname, ...node }))

  const renderCertificate = (node: FqdnNodeRow) => {
    if (node.error || !node.servedFrom) return '-'
    return node.servedFrom === INSTALLED_CERTIFICATE_DIR
      ? t('settings.fqdn.nodes.installedCertificate')
      : t('settings.fqdn.nodes.applianceCertificate')
  }

  return (
    <FqdnNodeBasicTable rows={rows}>
      <FqdnNodeBasicTable.Column
        label={t('settings.fqdn.nodes.hostname')}
        property="hostname"
      />
      <FqdnNodeBasicTable.Column
        label={t('settings.fqdn.nodes.role')}
        property="role"
      >
        {(role) => {
          if (!role) return '-'
          return isNodeRole(role) ? t(`common.node.roles.${role}`) : role
        }}
      </FqdnNodeBasicTable.Column>
      <FqdnNodeBasicTable.Column label={t('settings.fqdn.nodes.fqdn')}>
        {(_, node) => {
          if (node.error) return '-'
          return node.fqdn || t('settings.fqdn.nodes.controlVip')
        }}
      </FqdnNodeBasicTable.Column>
      <FqdnNodeBasicTable.Column label={t('settings.fqdn.nodes.certificate')}>
        {(_, node) => renderCertificate(node)}
      </FqdnNodeBasicTable.Column>
      <FqdnNodeBasicTable.Column
        label={t('settings.fqdn.nodes.error')}
        property="error"
      >
        {(error) => error || '-'}
      </FqdnNodeBasicTable.Column>
    </FqdnNodeBasicTable>
  )
}
