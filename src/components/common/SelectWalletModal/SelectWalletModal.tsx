import { BottomSheetFlatList, BottomSheetView } from '@gorhom/bottom-sheet'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import BottomSheet from 'components/common/BottomSheet'
import BottomSpace from 'components/common/BottomSpace'
import Columns from 'components/common/Columns'
import CustomText from 'components/common/CustomText'
import { Space } from 'components/common/Space'
import { useAppSelector } from 'hooks/redux'
import useGetPrice from 'hooks/useGetPrice'
import { useStyles } from 'hooks/useStyles'
import React, { RefObject } from 'react'
import { View } from 'react-native'
import R from 'res'
import { getAssetsSelector } from 'state/assets/selectors'
import { getUserSelector } from 'state/user/selectors'
import { Asset } from 'types/data'
import { showAmount } from 'utils/helpers.ts'
import { getIconByTicker } from 'utils/IconByTicker'

import CustomTouchable from '../CustomTouchable'
import stylesConfig from './SelectWalletModal.styles'

interface IProps {
  innerRef?: RefObject<BottomSheetModalMethods>
  onItemPress?: (item: Asset) => void
  snapPoints?: string[]
  data?: Asset[]
}

export const SelectWalletModal = (props: IProps) => {
  const { innerRef, onItemPress, snapPoints = ['70%'], data } = props
  const styles = useStyles(stylesConfig)
  const { assetsData } = useAppSelector(getAssetsSelector)
  const { user } = useAppSelector(getUserSelector)
  const { getPrice } = useGetPrice()

  return (
    <BottomSheet
      ref={innerRef}
      snapPoints={snapPoints || ['80%']}
      maxDynamicContentSize={R.consts.SCREEN_HEIGHT * 0.92}>
      <BottomSheetView>
        <Columns align="center" justify="center">
          <CustomTouchable onPress={() => innerRef?.current?.dismiss()}>
            <R.icons.CloseIcon />
          </CustomTouchable>

          <CustomText center flex size={16} bold>
            Your digital asset holdings
          </CustomText>

          <Space width={24} />
        </Columns>

        <Space height={24} />

        <BottomSheetFlatList
          data={data ? data : assetsData}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <Space height={16} />}
          ListFooterComponent={() => <Space height={100} />}
          renderItem={({ item }) => {
            const convertItem = getPrice({
              from: item.asset,
              to: 'USD',
              value:
                parseFloat(
                  user?.accountBalance?.crypto?.[item.asset]?.toString() || '0',
                ) || 0,
              type: 'BUY',
            })

            return (
              <CustomTouchable
                style={styles.item}
                onPress={() => onItemPress?.(item)}>
                <Columns align="center">
                  {getIconByTicker(item.asset)}

                  <Space width={16} />

                  <View>
                    <CustomText size={16}>{item.name}</CustomText>
                    <CustomText size={12} medium color="graySecondaryText">
                      {item.asset}
                    </CustomText>
                  </View>
                </Columns>

                <Space width={16} />

                <View style={styles.price_content}>
                  <CustomText size={16}>
                    {user?.accountBalance?.crypto?.[item.asset] || '0'}
                  </CustomText>

                  <CustomText size={12} medium color="graySecondaryText">
                    {showAmount(convertItem.amount)}
                  </CustomText>
                </View>
              </CustomTouchable>
            )
          }}
        />
        <BottomSpace />
      </BottomSheetView>
    </BottomSheet>
  )
}
