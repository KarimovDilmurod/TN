import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { View } from 'react-native'
import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

const CompareLegend = () => {
  const styles = useStyles(stylesConfig)

  return (
    <View style={styles.legendContainer}>
      <View style={styles.legendItem}>
        <View style={[styles.legendColor, styles.legendColorGreen]} />
        <CustomText size={12} color="graySecondaryText">
          Лучший показатель
        </CustomText>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendColor, styles.legendColorRed]} />
        <CustomText size={12} color="graySecondaryText">
          Худший показатель
        </CustomText>
      </View>
    </View>
  )
}

const stylesConfig = createStyles(() => ({
  legendContainer: {
    paddingHorizontal: s(20),
    paddingVertical: vs(24),
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(24),
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  legendColor: {
    width: s(20),
    height: s(20),
    borderRadius: s(4),
  },
  legendColorGreen: {
    backgroundColor: '#4CAF50',
  },
  legendColorRed: {
    backgroundColor: '#FF5722',
  },
}))

export default React.memo(CompareLegend)
