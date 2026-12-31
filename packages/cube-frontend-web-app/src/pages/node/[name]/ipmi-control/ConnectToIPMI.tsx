import { FormEvent, useContext, useState } from 'react'
import { useNavigate } from 'react-router'
import { upperFirst } from 'lodash'
import { useTranslation } from 'react-i18next'
import { Node } from '@cube-frontend/api'
import {
  CubeButton,
  CubeInput,
  CubePasswordInput,
  CubeStatusReaction,
  CubeStroke,
} from '@bigstack-oss/cube-ui'
import { nodesApi } from '@cube-frontend/web-app/api/cosApi'
import { DataCenterContext } from '@cube-frontend/web-app/context/DataCenterContext'
import { useCosMutationRequest } from '@cube-frontend/web-app/hooks/useCosRequest/useCosMutationRequest'
import { verifyIpmiResponseToLog } from './ipmiUtils'
import { IPMISetup, useIPMISetup } from './useIPMISetup'

type ConnectToIPMIProps = {
  node: Node | undefined
  backHref: string
  isVerified: boolean
  onLogChange: (log: string) => void
  toggleValidationLog: (isOpen?: boolean) => void
}

export const ConnectToIPMI = (props: ConnectToIPMIProps) => {
  const { node, backHref, isVerified, onLogChange, toggleValidationLog } = props

  const { t } = useTranslation()

  const navigate = useNavigate()

  const { dataCenter } = useContext(DataCenterContext)

  const {
    setup,
    fieldsValidity,
    allFieldsValid,
    onSetupChange,
    getParsedSetup,
  } = useIPMISetup(node?.ipmi.ip ?? '')

  const {
    isLoading: isVerifying,
    errorState,
    mutateResource: verifyNodeIpmi,
  } = useCosMutationRequest(nodesApi.verifyNodeIpmi)

  const [isSaving, setIsSaving] = useState(false)

  const onVerify = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()

    if (isVerifying || !allFieldsValid) return

    toggleValidationLog(true)

    try {
      const data = await verifyNodeIpmi({
        dataCenter: dataCenter!.name,
        nodeName: node!.hostname,
        nodeIpmiSettingRequest: getParsedSetup(),
      })
      onLogChange(verifyIpmiResponseToLog(data))
    } catch (error) {
      console.error('Verify IPMI setup error: ', error)
      onLogChange('')
    }
  }

  const renderValidationResult = () => {
    if (isVerified) return <CubeStatusReaction status="success" />
    if (errorState) {
      return (
        <CubeStatusReaction
          status="failed"
          message={upperFirst(errorState.api?.msg)}
        />
      )
    }
    return null
  }

  const goBack = (): void => {
    navigate(backHref)
  }

  const handleSetupChange = (field: keyof IPMISetup, value: string): void => {
    onSetupChange(field, value)
    onLogChange('')
  }

  const onConfirmClick = async (): Promise<void> => {
    setIsSaving(true)
    try {
      await nodesApi.setNodeIpmi({
        dataCenter: dataCenter!.name,
        nodeName: node!.hostname,
        nodeIpmiSettingRequest: getParsedSetup(),
      })
      goBack()
    } catch (error) {
      console.error('Enable IPMI error: ', error)
      setIsSaving(false)
    }
  }

  const isInputDisabled = isVerifying || isSaving

  return (
    <div className="flex flex-col gap-y-4">
      <p className="primary-body5 text-functional-text">
        {t('nodes.ipmiControl.connectToImpi.message')}
      </p>
      <form className="flex flex-col gap-y-4" onSubmit={onVerify}>
        <CubeInput
          label={t('nodes.ipmiControl.port')}
          placeholder={t('nodes.ipmiControl.port')}
          value={setup.port}
          errorMessage={
            !!setup.port &&
            !fieldsValidity.port &&
            t('nodes.ipmiControl.invalidPort')
          }
          isLoading={!node}
          disabled={isInputDisabled}
          onChange={(e) => handleSetupChange('port', e.target.value)}
        />
        <CubeInput
          label={t('nodes.ipmiControl.ip')}
          placeholder={t('nodes.ipmiControl.ip')}
          value={setup.ip}
          errorMessage={
            !!setup.ip && !fieldsValidity.ip && t('nodes.ipmiControl.invalidIp')
          }
          isLoading={!node}
          disabled={isInputDisabled}
          onChange={(e) => handleSetupChange('ip', e.target.value)}
        />
        <CubeInput
          label={t('nodes.ipmiControl.username')}
          placeholder={t('nodes.ipmiControl.username')}
          value={setup.username}
          errorMessage={
            !!setup.username &&
            !fieldsValidity.username &&
            t('nodes.ipmiControl.invalidUsername')
          }
          isLoading={!node}
          disabled={isInputDisabled}
          onChange={(e) => handleSetupChange('username', e.target.value)}
        />
        <CubePasswordInput
          label={t('nodes.ipmiControl.password')}
          placeholder={t('nodes.ipmiControl.password')}
          value={setup.password}
          errorMessage={
            !!setup.password &&
            !fieldsValidity.password &&
            t('nodes.ipmiControl.invalidPassword')
          }
          isLoading={!node}
          disabled={isInputDisabled}
          onChange={(e) => handleSetupChange('password', e.target.value)}
        />
        <div className="flex items-center gap-x-4">
          <CubeButton
            type="secondary"
            htmlType="submit"
            className="self-start"
            loading={isVerifying}
            disabled={!allFieldsValid || isSaving}
          >
            {t('nodes.ipmiControl.verify')}
          </CubeButton>
          {renderValidationResult()}
        </div>
      </form>
      <CubeStroke type="dot" />
      <div className="mt-3 flex items-center gap-x-4">
        <CubeButton
          loading={isSaving}
          disabled={!node || !allFieldsValid || !isVerified}
          onClick={onConfirmClick}
        >
          {t('nodes.ipmiControl.confirm')}
        </CubeButton>
        <CubeButton type="ghost" disabled={!node} onClick={goBack}>
          {t('nodes.ipmiControl.cancel')}
        </CubeButton>
      </div>
    </div>
  )
}
