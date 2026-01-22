import { BottomSheetView } from '@gorhom/bottom-sheet'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import BottomSpace from 'components/common/BottomSpace'
import React, { RefObject } from 'react'
import { View } from 'react-native'
import { ExchangesData } from 'types/data.ts'
import { formatDateWithTime } from 'utils/formatDate.ts'

import BottomSheet from '../BottomSheet'
import Columns from '../Columns'
import CustomText from '../CustomText'
import { Space } from '../Space'

interface IProps {
  innerRef?: RefObject<BottomSheetModalMethods>
  transaction: ExchangesData | null
}

export const HistoryDetailModal = (props: IProps) => {
  const { innerRef, transaction } = props

  // const onShare = async () => {
  //   try {
  //     const result = await Share.share({
  //       message:
  //         'React Native | A framework for building native apps using React',
  //     })
  //     if (result.action === Share.sharedAction) {
  //       if (result.activityType) {
  //       } else {
  //       }
  //     } else if (result.action === Share.dismissedAction) {
  //     }
  //   } catch (error: any) {
  //     Alert.alert(error.message)
  //   }
  // }

  let usdAmount: number | string = 0
  let cryptoAmount = 0

  if (transaction?.direction === 'BUY') {
    usdAmount = transaction?.volumeOrdered.toFixed(2)
    cryptoAmount = transaction?.volumeExecuted || 0
  }

  if (transaction?.direction === 'SELL') {
    usdAmount = transaction?.cost.toFixed(2)
    cryptoAmount = transaction?.volumeOrdered || 0
  }

  if (transaction?.swap) {
    usdAmount = 0
    cryptoAmount = transaction.volumeExecuted || 0
  }

  return (
    <BottomSheet
      ref={innerRef}
      snapPoints={['50%']}
      enableDynamicSizing={false}>
      <BottomSheetView>
        <Columns columnContainer>
          {+usdAmount.toString() > 0 ? (
            <>
              <CustomText color="textSecondary">{`$${usdAmount}`}</CustomText>
              <Space height={5} />
            </>
          ) : null}
          <CustomText size={30} bold>
            {cryptoAmount}
          </CustomText>
          <Space width={24} />
        </Columns>

        <Space height={24} />

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Status
          </CustomText>
          <CustomText size={12}>
            {transaction?.status === 'CLOSED'
              ? 'COMPLETED'
              : transaction?.status}
          </CustomText>
        </Columns>
        <Space height={8} />

        {transaction?.updated ? (
          <View>
            <Columns justify="space-between" align="center">
              <CustomText color="textSecondary" size={12}>
                Initiated
              </CustomText>
              <CustomText size={12}>
                {formatDateWithTime(transaction?.updated)}
              </CustomText>
            </Columns>
            <Space height={8} />
          </View>
        ) : null}

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Currency source
          </CustomText>
          <CustomText size={12}>{transaction?.baseAsset}</CustomText>
        </Columns>
        <Space height={8} />

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Source value
          </CustomText>
          <CustomText size={12}>{transaction?.volumeExecuted || 0}</CustomText>
        </Columns>

        <Space height={8} />

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Currency target
          </CustomText>
          <CustomText size={12}>{transaction?.quoteAsset}</CustomText>
        </Columns>

        <Space height={8} />

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Target value
          </CustomText>
          <CustomText size={12}>{transaction?.cost || 0}</CustomText>
        </Columns>

        <Space height={8} />

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Network fee
          </CustomText>
          <CustomText
            size={
              12
            }>{`${transaction?.exchangeFee} ${transaction?.exchangeFeeCurrency}`}</CustomText>
        </Columns>

        <Space height={8} />

        <Columns justify="space-between" align="center">
          <CustomText color="textSecondary" size={12}>
            Service fee
          </CustomText>
          <CustomText
            size={
              12
            }>{`${transaction?.platformFee} ${transaction?.platformFeeCurrency}`}</CustomText>
        </Columns>

        <Space height={8} />

        <BottomSpace />
      </BottomSheetView>
    </BottomSheet>
  )
}
