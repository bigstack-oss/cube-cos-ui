import { useTranslation } from 'react-i18next'
import { Node, OperateNodeIpmiOperationEnum } from '@cube-frontend/api'
import { CubeButton, CubeModal, CubeOverflowMenu } from '@bigstack-oss/cube-ui'
import { MonochromePower } from '@bigstack-oss/cube-ui/icons'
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
    <>
      <CubeOverflowMenu
        triggerElement={
          <CubeButton loading={isIPMIOperating} disabled={isInPoweringStatus}>
            {t('nodes.details.action')}
          </CubeButton>
        }
      >
        <CubeOverflowMenu.Title>
          {t('nodes.details.action.basic')}
        </CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item
          title={t('nodes.details.action.createSupportFiles')}
          disabled={!canCreateSupportFile(node)}
          onClick={onCreateSupportFileClick}
        />
        {node.ipmi.isConnected && (
          <>
            <CubeOverflowMenu.Divider />
            <CubeOverflowMenu.Title>
              {t('nodes.details.action.ipmiControl')}
            </CubeOverflowMenu.Title>
            {showPowerCycle && (
              <CubeOverflowMenu.Item
                title={t('nodes.details.action.powerCycle')}
                onClick={() =>
                  onOperationClick(OperateNodeIpmiOperationEnum.Powercycle)
                }
              />
            )}
            {showPowerOn && (
              <CubeOverflowMenu.Item
                title={t('nodes.details.action.powerOn')}
                trailing={<MonochromePower className="icon-md" />}
                onClick={() =>
                  onOperationClick(OperateNodeIpmiOperationEnum.Poweron)
                }
              />
            )}
            {showPowerOff && (
              <CubeOverflowMenu.Item
                title={t('nodes.details.action.powerOff')}
                trailing={<MonochromePower className="icon-md" />}
                onClick={() =>
                  onOperationClick(OperateNodeIpmiOperationEnum.Poweroff)
                }
              />
            )}
          </>
        )}
      </CubeOverflowMenu>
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
    </>
  )
}
