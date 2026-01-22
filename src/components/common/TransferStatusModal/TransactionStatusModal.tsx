import { BottomSheetView } from '@gorhom/bottom-sheet'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import BottomSheet from 'components/common/BottomSheet'
import Columns from 'components/common/Columns'
import CustomText from 'components/common/CustomText'
import { Space } from 'components/common/Space'
import { useColors } from 'hooks/useColors'
import useSmartNavigation from 'hooks/useSmartNavigation'
import { useStyles } from 'hooks/useStyles'
import React, { RefObject } from 'react'
import { StatusBar, View } from 'react-native'
import R from 'res'

import CustomTouchable from '../CustomTouchable'
import stylesConfig from './TransactionStatusModal.styles'

interface IProps {
  innerRef?: RefObject<BottomSheetModalMethods>
  snapPoints?: string[]
  status?: string
  firsPrice?: string
  secondPrice?: string
  date?: string
  to?: string
  youWillReceive?: string
  exchangeRate?: string
  networkFee?: string
  serviceFee?: string
  destinationAmount?: string
  walletAddress?: string
  recipient?: string
  onDismiss?: () => void
  // bitcoinInfo?: string
  sendAmount?: string
  sendAsset?: string
  fee?: string
}

export const TransferStatusModal = (props: IProps) => {
  const {
    innerRef,
    snapPoints = ['100%'],
    status,
    firsPrice,
    secondPrice,
    date,
    to,
    youWillReceive,
    exchangeRate,
    networkFee,
    serviceFee,
    destinationAmount,
    walletAddress,
    recipient,
    onDismiss,
    sendAmount,
    sendAsset,
    fee,
    // bitcoinInfo,
  } = props

  const styles = useStyles(stylesConfig)
  useSmartNavigation()
  const colors = useColors()

  return (
    <BottomSheet
      ref={innerRef}
      onDismiss={onDismiss}
      snapPoints={snapPoints}
      enableContentPanningGesture={false}
      containerStyle={styles.bottomShetcontainer}
      backgroundStyle={styles.main}
      maxDynamicContentSize={R.consts.SCREEN_HEIGHT * 0.92}>
      <BottomSheetView>
        <Space height={16} />
        <StatusBar backgroundColor={colors.darkBlueBackground} />
        <View>
          <Columns align="center" justify="center" columnContainer>
            {status === 'CLOSED' && <R.icons.ComplitedIcon />}
            {status === 'PENDING' && <R.icons.PendingdIcon />}
            {status === 'IN PROGRESS' && <R.icons.InProgressIcon />}
            {status === 'ERROR' && <R.icons.ErrorStatusIcon />}

            <Space height={24} />

            <CustomText color="darkText">Transfer status</CustomText>

            <CustomText color="white">
              {status === 'CLOSED' ? 'COMPLETED' : status}
            </CustomText>

            <Space height={12} />

            {firsPrice ? (
              <CustomText color="white" style={{ lineHeight: 46 }} size={30}>
                - {firsPrice}
              </CustomText>
            ) : null}

            {sendAmount ? (
              <CustomText color="white" style={{ lineHeight: 46 }} size={30}>
                {sendAmount} {sendAsset}
              </CustomText>
            ) : null}

            {secondPrice ? (
              <CustomText color="white" style={{ lineHeight: 46 }} size={30}>
                + {secondPrice}
              </CustomText>
            ) : null}
            <Space height={26} />

            <Columns justify="space-between" fullWidth>
              <CustomText size={12} color="darkText">
                Date
              </CustomText>
              <CustomText size={12} color="white">
                {date}
              </CustomText>
            </Columns>

            {to ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  To
                </CustomText>
                <CustomText size={12} color="white">
                  {to}
                </CustomText>
              </Columns>
            ) : null}

            {youWillReceive ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  You will receive
                </CustomText>
                <CustomText size={12} color="white">
                  {youWillReceive}
                </CustomText>
              </Columns>
            ) : null}

            {networkFee ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Network fee
                </CustomText>
                <CustomText size={12} color="white">
                  {networkFee}
                </CustomText>
              </Columns>
            ) : null}

            {serviceFee ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Service fee
                </CustomText>
                <CustomText size={12} color="white">
                  {serviceFee}
                </CustomText>
              </Columns>
            ) : null}

            {exchangeRate ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Exchange rate
                </CustomText>
                <CustomText size={12} color="white">
                  {exchangeRate}
                </CustomText>
              </Columns>
            ) : null}

            {destinationAmount ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Destination amount
                </CustomText>
                <CustomText size={12} color="white">
                  {destinationAmount}
                </CustomText>
              </Columns>
            ) : null}

            {walletAddress ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Wallet Address
                </CustomText>
                <CustomText numberOfLines={1} size={12} color="white">
                  {walletAddress.substring(0, 14)}...
                </CustomText>
              </Columns>
            ) : null}

            {fee ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Fee
                </CustomText>
                <CustomText numberOfLines={1} size={12} color="white">
                  {fee}
                </CustomText>
              </Columns>
            ) : null}

            {recipient ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  Recipient
                </CustomText>
                <CustomText size={12} color="white">
                  {recipient}
                </CustomText>
              </Columns>
            ) : null}

            {/* {bitcoinInfo ? (
              <Columns justify="space-between" fullWidth>
                <CustomText size={12} color="darkText">
                  To BTC Wallet
                </CustomText>
                <CustomText size={12} color="white">
                  {bitcoinInfo}
                </CustomText>
              </Columns>
            ) : null} */}

            <Space height={24} />
          </Columns>
          <CustomTouchable
            style={styles.backButton}
            onPress={() => {
              innerRef?.current?.dismiss()
            }}>
            <R.icons.ModalBackIcon />
          </CustomTouchable>

          <Space height={50} />
        </View>
      </BottomSheetView>
    </BottomSheet>
  )
}
