import { useTranslation } from 'react-i18next'
import {
  CubeIconText,
  CubeLoadingSpinner,
  CubeTableInput,
} from '@bigstack-oss/cube-ui'
import { GetCosBasicTable } from '@cube-frontend/ui-library'
import { noop } from 'lodash'
import { EmailSendersHeader } from './EmailSendersHeader'
import { EmailSenderRow } from './emailSendersUtils'
import { ActionCell } from './tableCells/ActionCell'
import { AuthCell } from './tableCells/AuthCell'
import { PasswordCell } from './tableCells/PasswordCell'
import { TlsCell } from './tableCells/TlsCell'
import { UseEmailSenderRows } from './useEmailSenderRows'
import { useEmailSenderRowsErrorMap } from './useEmailSenderRowsErrorMap'
import { useVerifyEmailSenderModal } from './useVerifyEmailSenderModal'
import { VerifyEmailSenderModal } from './VerifyEmailSenderModal'

type EmailSendersProps = UseEmailSenderRows & {
  isLoading: boolean
}

const EmailSenderTable = GetCosBasicTable<EmailSenderRow>()

export const EmailSenders = (props: EmailSendersProps) => {
  const {
    isLoading,
    rows,
    onEditClick,
    onCancelEditClick,
    onChange,
    onFieldChange,
    onSaveClick,
    onSenderVerified: onSenderVerifiedProp,
  } = props

  const { t } = useTranslation()

  const rowsErrorMap = useEmailSenderRowsErrorMap(rows)

  const {
    isVerifyModalOpen,
    toBeVerifiedRow,
    onVerifyClick,
    onCloseVerifyModal,
  } = useVerifyEmailSenderModal(rows)

  const onSenderVerified = (rowId: string): void => {
    onSenderVerifiedProp(rowId)
    onCloseVerifyModal()
  }

  return (
    <div className="flex flex-col gap-y-2">
      {/* Hide the add button because the "Add Email Sender" feature
          is not available in phase 1. */}
      <EmailSendersHeader isAddButtonVisible={false} onAddButtonClick={noop} />
      <EmailSenderTable isLoading={isLoading} rows={rows}>
        <EmailSenderTable.Column
          property="from"
          label={t('settings.emailSender.fromEmail')}
        >
          {(from, row) => (
            <div className="flex items-center gap-x-2">
              {row.isEditing ? (
                <CubeTableInput
                  className="w-36"
                  name={'from' satisfies keyof EmailSenderRow}
                  type="email"
                  value={from}
                  placeholder={t('settings.emailSender.fromEmail')}
                  errorMessage={rowsErrorMap.get(row.id)?.from}
                  disabled={row.status.isUpdating}
                  onChange={(e) => onChange(row.id, e)}
                />
              ) : (
                <div className="flex items-center gap-2">
                  {from}
                  {!row.isNew && !row.accessVerified && (
                    <CubeIconText type="warning">
                      {t('settings.emailSender.unverified')}
                    </CubeIconText>
                  )}
                  {row.status.isUpdating && (
                    <CubeLoadingSpinner variant="dot120" />
                  )}
                </div>
              )}
            </div>
          )}
        </EmailSenderTable.Column>
        <EmailSenderTable.Column
          property="host"
          label={t('settings.emailSender.host')}
        >
          {(host, row) =>
            row.isEditing ? (
              <CubeTableInput
                className="w-36"
                name={'host' satisfies keyof EmailSenderRow}
                value={host}
                placeholder={t('settings.emailSender.host')}
                errorMessage={rowsErrorMap.get(row.id)?.host}
                disabled={row.status.isUpdating}
                onChange={(e) => onChange(row.id, e)}
              />
            ) : (
              host
            )
          }
        </EmailSenderTable.Column>
        <EmailSenderTable.Column
          property="port"
          label={t('settings.emailSender.port')}
        >
          {(port, row) =>
            row.isEditing ? (
              <CubeTableInput
                className="w-16"
                name={'port' satisfies keyof EmailSenderRow}
                value={port}
                placeholder={t('settings.emailSender.port')}
                errorMessage={rowsErrorMap.get(row.id)?.port}
                disabled={row.status.isUpdating}
                onChange={(e) => onChange(row.id, e)}
              />
            ) : (
              port
            )
          }
        </EmailSenderTable.Column>
        <EmailSenderTable.Column
          property="tls"
          label={t('settings.emailSender.tls')}
        >
          {(_, row) => (
            <TlsCell
              row={row}
              onFieldChange={(payload) => onFieldChange(row.id, payload)}
            />
          )}
        </EmailSenderTable.Column>
        <EmailSenderTable.Column
          property="auth"
          label={t('settings.emailSender.auth')}
        >
          {(_, row) => (
            <AuthCell
              row={row}
              onFieldChange={(payload) => onFieldChange(row.id, payload)}
            />
          )}
        </EmailSenderTable.Column>
        <EmailSenderTable.Column
          property="username"
          label={t('settings.emailSender.username')}
        >
          {(username, row) =>
            row.isEditing ? (
              <CubeTableInput
                className="w-20"
                name={'username' satisfies keyof EmailSenderRow}
                value={username}
                placeholder={t('settings.emailSender.username')}
                errorMessage={rowsErrorMap.get(row.id)?.username}
                disabled={row.status.isUpdating || !row.auth}
                onChange={(e) => onChange(row.id, e)}
              />
            ) : (
              username
            )
          }
        </EmailSenderTable.Column>
        <EmailSenderTable.Column
          property="password"
          label={t('settings.emailSender.password')}
        >
          {(_, row) => (
            <PasswordCell row={row} onChange={(e) => onChange(row.id, e)} />
          )}
        </EmailSenderTable.Column>
        <EmailSenderTable.Column>
          {(_, row) => (
            <ActionCell
              row={row}
              rowError={rowsErrorMap.get(row.id)}
              nonEditingActions={{
                onEditClick,
                onVerifyClick,
              }}
              editingActions={{
                onSaveClick,
                onCancelEditClick,
              }}
            />
          )}
        </EmailSenderTable.Column>
      </EmailSenderTable>
      <VerifyEmailSenderModal
        isOpen={isVerifyModalOpen}
        toBeVerifiedRow={toBeVerifiedRow}
        onSenderVerified={onSenderVerified}
        onClose={onCloseVerifyModal}
      />
    </div>
  )
}
