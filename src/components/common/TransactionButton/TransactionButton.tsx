import CustomTouchable from 'components/common/CustomTouchable'
import { useStyles } from 'hooks/useStyles'
import React from 'react'

import Columns from '../Columns'
import CustomText from '../CustomText'
import { Space } from '../Space'
import stylesConfig from './TransactionButton.styles'

export interface ITransactionButtonProps {
  text: string
  onPress: (() => void) | undefined
  style?: object
  textStyle?: object
  icon: React.ReactNode
}

const TransactionButton = ({
  onPress,
  text,
  style,
  textStyle,
  icon,
}: ITransactionButtonProps) => {
  const styles = useStyles(stylesConfig)

  return (
    <CustomTouchable style={[styles.button, style]} onPress={onPress}>
      <Columns align="center" justify="center" columnContainer>
        {icon && <Columns style={styles.iconStyle}>{icon}</Columns>}

        <Space height={8} />

        <CustomText style={[textStyle]} size={12} children={text} />
      </Columns>
    </CustomTouchable>
  )
}

export default TransactionButton
