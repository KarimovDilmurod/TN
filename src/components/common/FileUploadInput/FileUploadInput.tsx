import Clipboard from '@react-native-clipboard/clipboard'
import CustomTouchable from 'components/common/CustomTouchable'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { ReactNode } from 'react'
import { View } from 'react-native'
import { DocumentPickerResponse } from 'react-native-document-picker'
import R from 'res'

import Columns from '../Columns'
import CustomText from '../CustomText'
import { Space } from '../Space'
import stylesConfig from './FileUploadInput.styles'

export interface IFileUploadInputProps {
  WalletAddressValue?: string
  rightIcon?: ReactNode
  typeUploadFile: boolean
  docData?: DocumentPickerResponse[] | null
  onPressUploadFile?: () => void
  clearPickerData?: () => void
  secondary?: boolean
}

const FileUploadInput = ({
  typeUploadFile = false,
  WalletAddressValue = '',
  clearPickerData,
  onPressUploadFile,
  docData,
  secondary = false,
}: IFileUploadInputProps) => {
  const styles = useStyles(stylesConfig)
  const colors = useColors()

  const onCopyWalletAddress = () => {
    Clipboard.setString(WalletAddressValue)
  }

  return (
    <CustomTouchable
      onPress={onPressUploadFile}
      style={[
        styles.container,
        { backgroundColor: secondary ? colors.grayBackground : colors.white },
      ]}>
      {typeUploadFile ? (
        <>
          {docData ? (
            <Columns
              style={{ width: '95%' }}
              align="center"
              justify="space-between"
              fullWidth>
              <Columns columnContainer>
                {docData.map((file, idx) => (
                  <CustomText
                    key={idx}
                    numberOfLines={1}
                    size={16}
                    color="blue">
                    {file.name}
                  </CustomText>
                ))}
              </Columns>

              <CustomTouchable onPress={clearPickerData}>
                <R.icons.CloseIcon color={colors.blue} />
              </CustomTouchable>
            </Columns>
          ) : (
            <Columns align="center" justify="space-between" fullWidth>
              <CustomText size={secondary ? 16 : 12} medium={!secondary}>
                {'Upload supporting documents'}
              </CustomText>
              <R.icons.ReceiveIcon color={colors.blue} />
            </Columns>
          )}
        </>
      ) : (
        <Columns align="center" justify="space-between" flex>
          <View style={styles.flex}>
            <CustomText size={12} color="graySecondaryText" medium>
              {'Wallet Address'}
            </CustomText>
            <CustomText numberOfLines={1} size={16}>
              {WalletAddressValue}
            </CustomText>
          </View>

          <Space width={12} />

          <CustomTouchable onPress={onCopyWalletAddress}>
            <R.icons.ClipboardIcon />
          </CustomTouchable>
        </Columns>
      )}
    </CustomTouchable>
  )
}

export default FileUploadInput
