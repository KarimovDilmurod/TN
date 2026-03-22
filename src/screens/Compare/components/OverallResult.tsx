import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { View } from 'react-native'
import Animated from 'react-native-reanimated'
import { s, vs } from 'react-native-size-matters/extend'
import { TProduct } from 'state/compare/types'
import { createStyles } from 'utils/createStyles'

interface OverallResultProps {
  product1: TProduct
  product2: TProduct
  scores: {
    score1: number
    score2: number
    percentage1: number
    percentage2: number
  }
  fadeStyle: any
  winnerColor: string
  loserColor: string
}

const OverallResult = ({
  product1,
  product2,
  scores,
  fadeStyle,
  winnerColor,
  loserColor,
}: OverallResultProps) => {
  const styles = useStyles(stylesConfig)

  return (
    <Animated.View style={[styles.overallComparisonContainer, fadeStyle]}>
      {/* Single Progress Bar Container */}
      <View style={styles.singleProgressContainer}>
        {/* Product Info */}
        <View style={styles.productInfoContainer}>
          <View style={styles.productInfo}>
            <CustomText size={12} color="graySecondaryText" numberOfLines={2}>
              {product1.name}
            </CustomText>
            <CustomText
              size={14}
              bold
              color={scores.percentage1 > scores.percentage2 ? 'green' : 'red'}>
              {scores.percentage1.toFixed(1)}%
            </CustomText>
            <CustomText size={11} color="graySecondaryText">
              {scores.score1.toFixed(1)} баллов
            </CustomText>
          </View>

          <View style={styles.productInfo}>
            <CustomText size={12} color="graySecondaryText" numberOfLines={2}>
              {product2.name}
            </CustomText>
            <CustomText
              size={14}
              bold
              color={scores.percentage2 > scores.percentage1 ? 'green' : 'red'}>
              {scores.percentage2.toFixed(1)}%
            </CustomText>
            <CustomText size={11} color="graySecondaryText">
              {scores.score2.toFixed(1)} баллов
            </CustomText>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.singleProgressBarBackground}>
          <Animated.View
            style={[
              styles.singleProgressFill1,
              {
                width: `${scores.percentage1}%`,
                backgroundColor:
                  scores.percentage1 > scores.percentage2
                    ? winnerColor
                    : loserColor,
              },
            ]}
          />
          <Animated.View
            style={[
              styles.singleProgressFill2,
              {
                width: `${scores.percentage2}%`,
                backgroundColor:
                  scores.percentage2 > scores.percentage1
                    ? winnerColor
                    : loserColor,
              },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  )
}

const stylesConfig = createStyles(() => ({
  overallComparisonContainer: {
    paddingHorizontal: s(20),
    paddingTop: vs(18),
  },
  singleProgressContainer: {
    backgroundColor: '#fff',
    borderRadius: s(8),
    padding: s(20),
    marginTop: vs(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 8,
  },
  productInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: s(16),
  },
  productInfo: {
    alignItems: 'center',
    flex: 1,
    gap: vs(4),
  },
  singleProgressBarBackground: {
    height: s(12),
    backgroundColor: '#f0f0f0',
    borderRadius: s(6),
    overflow: 'hidden',
    marginVertical: vs(16),
    flexDirection: 'row',
    position: 'relative',
  },
  singleProgressFill1: {
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: s(1),
  },
  singleProgressFill2: {
    height: '100%',
    borderRadius: s(1),
    position: 'absolute',
    right: 0,
    top: 0,
  },
  sectionTitle: {
    textAlign: 'center',
  },
}))

export default React.memo(OverallResult)
