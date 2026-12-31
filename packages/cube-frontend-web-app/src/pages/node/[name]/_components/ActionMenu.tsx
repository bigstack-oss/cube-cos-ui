import { useTranslation } from 'react-i18next'
import { Node, OperateNodeIpmiOperationEnum } from '@cube-frontend/api'
import { CubeButton, CubeModal } from '@bigstack-oss/cube-ui'
import { MonochromePower } from '@bigstack-oss/cube-ui/icons'
import { CosOverflowMenu } from '@cube-frontend/ui-library'
import { canCreateSupportFile } from '@cube-frontend/web-app/utils/node'
import { useConfirmOperationModal } from './useConfirmOperationModal'
import { useIPMIOperations } from './useIPMIOperations'

type ActionMenuProps = {
  node: Node
  onCreateSupportFileClick: () => void
}

export const ActionMenu = (props: ActionMenuProps) => {
  const { node, onCreateSupportFileClick } = props

  const { t } = useTranslation()

  const {
    isIPMIOperating,
    isInPoweringStatus,
    showPowerOn,
    showPowerOff,
    showPowerCycle,
    powerOn,
    powerOff,
    powerCycle,
  } = useIPMIOperations(node)

  const {
    desiredOperation,
    confirmationTitle,
    confirmationText,
    onOperationClick,
    onConfirmModalClose,
  } = useConfirmOperationModal(node.hostname)

  const onOperationConfirmed = () => {
    if (desiredOperation === OperateNodeIpmiOperationEnum.Poweron) {
      powerOn()
    } else if (desiredOperation === OperateNodeIpmiOperationEnum.Poweroff) {
      powerOff()
    } else if (desiredOperation === OperateNodeIpmiOperationEnum.Powercycle) {
      powerCycle()
    } else {
      throw new Error(`Unhandled operation ${desiredOperation}`)
    }
    onConfirmModalClose()
  }

  return (
    <CosOverflowMenu
      triggerElement={
        <CubeButton loading={isIPMIOperating} disabled={isInPoweringStatus}>
          {t('nodes.details.action')}
        </CubeButton>
      }
    >
      <CosOverflowMenu.Title>
        {t('nodes.details.action.basic')}
      </CosOverflowMenu.Title>
      <CosOverflowMenu.Item
        type="plain"
        title={t('nodes.details.action.createSupportFiles')}
        disabled={!canCreateSupportFile(node)}
        onClick={onCreateSupportFileClick}
      />
      {node.ipmi.isConnected && (
        <>
          <CosOverflowMenu.Divider />
          <CosOverflowMenu.Title>
            {t('nodes.details.action.ipmiControl')}
          </CosOverflowMenu.Title>
          {showPowerCycle && (
            <CosOverflowMenu.Item
              type="plain"
              title={t('nodes.details.action.powerCycle')}
              onClick={() =>
                onOperationClick(OperateNodeIpmiOperationEnum.Powercycle)
              }
            />
          )}
          {showPowerOn && (
            <CosOverflowMenu.Item
              type="trailing-icon"
              title={t('nodes.details.action.powerOn')}
              TrailingIcon={MonochromePower}
              onClick={() =>
                onOperationClick(OperateNodeIpmiOperationEnum.Poweron)
              }
            />
          )}
          {showPowerOff && (
            <CosOverflowMenu.Item
              type="trailing-icon"
              title={t('nodes.details.action.powerOff')}
              TrailingIcon={MonochromePower}
              onClick={() =>
                onOperationClick(OperateNodeIpmiOperationEnum.Poweroff)
              }
            />
          )}
        </>
      )}
      <CubeModal
        title={confirmationTitle}
        size="sm"
        isOpen={!!desiredOperation}
        actionText={t('nodes.details.actionModal.confirm')}
        onActionClick={onOperationConfirmed}
        onCloseClick={onConfirmModalClose}
      >
        <p className="primary-body2 text-functional-text">{confirmationText}</p>
      </CubeModal>
    </CosOverflowMenu>
  )
}
