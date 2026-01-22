import CustomText from 'components/common/CustomText'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { s } from 'react-native-size-matters/extend'
import R from 'res'
import { createStyles } from 'utils/createStyles'

interface CompareHeaderProps {
  onBackPress: () => void
  fadeStyle: any
}

const CompareHeader = ({ onBackPress, fadeStyle }: CompareHeaderProps) => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)

  return (
    <Animated.View style={[styles.header, fadeStyle]}>
      <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
        <R.icons.CarrotIcon
          direction="left"
          color={colors.primaryText}
          size={s(24)}
        />
      </TouchableOpacity>

      <CustomText size={16} bold color="primaryText">
        Сравнение товаров
      </CustomText>
      <View style={styles.placeholder} />
    </Animated.View>
  )
}

const stylesConfig = createStyles(() => ({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: s(20),
  },
  backButton: {
    paddingTop: s(8),
  },
  placeholder: {
    width: s(40),
  },
}))

export default React.memo(CompareHeader)
