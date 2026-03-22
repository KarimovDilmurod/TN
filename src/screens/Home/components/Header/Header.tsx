import CustomText from 'components/common/CustomText'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { s } from 'react-native-size-matters/extend'
import R from 'res'

import stylesConfig from './Header.styles'

interface HeaderProps {
  onFilterPress?: () => void
}

const Header = ({ onFilterPress }: HeaderProps) => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)

  return (
    <View style={styles.header}>
      <CustomText size={24} bold color="primaryText">
        Tanla
      </CustomText>
      <TouchableOpacity
        style={styles.notificationButton}
        onPress={onFilterPress}>
        <R.icons.FilterIcon color={colors.primaryText} size={s(20)} />
      </TouchableOpacity>
    </View>
  )
}

export default Header
