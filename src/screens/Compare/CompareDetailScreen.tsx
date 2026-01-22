import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import React, { useCallback, useEffect, useMemo } from 'react'
import { ScrollView, StyleSheet } from 'react-native'
import {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'
import { getSelectedProducts } from 'state/compare/selectors'
import { clearCompare } from 'state/compare/slice'
import { TProduct } from 'state/compare/types'

import {
  CharacteristicsComparison,
  CompareHeader,
  OverallResult,
  ProductImages,
} from './components'

interface CompareDetailScreenProps {
  navigation: any
}

interface ProductCharacteristics {
  battery: number
  camera: number
  ram: number
  storage: number
  screen: number
  weight: number
}

const ANIMATION_CONFIG = {
  FADE_DURATION: 800,
  SCALE_DURATION: 700,
} as const

const SCORE_WEIGHTS = {
  battery: 0.2,
  camera: 0.15,
  ram: 0.15,
  storage: 0.15,
  screen: 0.2,
  weight: 0.15,
} as const

const NORMALIZATION_CONFIG = {
  battery: { max: 5000, divisor: 50 },
  camera: { max: 50, multiplier: 2 },
  ram: { max: 16, multiplier: 6.25 },
  storage: { max: 500, divisor: 5 },
  screen: { max: 6.7, multiplier: 15 },
  weight: { base: 150, divisor: 2 },
} as const

const COLOR_CONFIG = {
  winner: '#42E367',
  loser: '#E34245',
} as const

const calculateOverallScore = (
  characteristics: ProductCharacteristics,
): number => {
  const normalized = {
    battery: Math.min(
      characteristics.battery / NORMALIZATION_CONFIG.battery.divisor,
      100,
    ),
    camera: Math.min(
      characteristics.camera * NORMALIZATION_CONFIG.camera.multiplier,
      100,
    ),
    ram: Math.min(
      characteristics.ram * NORMALIZATION_CONFIG.ram.multiplier,
      100,
    ),
    storage: Math.min(
      characteristics.storage / NORMALIZATION_CONFIG.storage.divisor,
      100,
    ),
    screen: Math.min(
      characteristics.screen * NORMALIZATION_CONFIG.screen.multiplier,
      100,
    ),
    weight: Math.max(
      100 -
        (characteristics.weight - NORMALIZATION_CONFIG.weight.base) /
          NORMALIZATION_CONFIG.weight.divisor,
      0,
    ),
  }

  const totalScore = Object.keys(SCORE_WEIGHTS).reduce((sum, key) => {
    const k = key as keyof typeof SCORE_WEIGHTS
    return sum + normalized[k] * SCORE_WEIGHTS[k]
  }, 0)

  return Math.round(totalScore)
}

const CompareDetailScreen = ({ navigation }: CompareDetailScreenProps) => {
  const colors = useColors()
  const dispatch = useAppDispatch()
  const selectedProducts = useAppSelector(getSelectedProducts)

  const fadeAnim = useSharedValue(0)
  const scaleAnim = useSharedValue(0.8)

  const fadeStyle = useAnimatedStyle(
    () => ({
      opacity: fadeAnim.value,
    }),
    [],
  )

  const fadeScaleStyle = useAnimatedStyle(
    () => ({
      opacity: fadeAnim.value,
      transform: [{ scale: scaleAnim.value }],
    }),
    [],
  )

  const [product1, product2] = selectedProducts as [TProduct, TProduct]
  const char1 = useMemo(() => product1?.characteristics, [product1])
  const char2 = useMemo(() => product2?.characteristics, [product2])

  const scores = useMemo(() => {
    if (!char1 || !char2) {
      return { score1: 0, score2: 0, percentage1: 50, percentage2: 50 }
    }

    const score1 = calculateOverallScore(char1)
    const score2 = calculateOverallScore(char2)
    const totalScore = score1 + score2
    const percentage1 = totalScore > 0 ? (score1 / totalScore) * 100 : 50
    const percentage2 = totalScore > 0 ? (score2 / totalScore) * 100 : 50

    return { score1, score2, percentage1, percentage2 }
  }, [char1, char2])

  const handleClearAndGoBack = useCallback(() => {
    dispatch(clearCompare())
    navigation.goBack()
  }, [dispatch, navigation])

  useEffect(() => {
    if (selectedProducts.length < 2) {
      navigation.goBack()
      return
    }

    fadeAnim.value = withTiming(1, {
      duration: ANIMATION_CONFIG.FADE_DURATION,
    })
    scaleAnim.value = withTiming(1, {
      duration: ANIMATION_CONFIG.SCALE_DURATION,
    })
  }, [selectedProducts, navigation, fadeAnim, scaleAnim])

  if (selectedProducts.length < 2) {
    return null
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top', 'bottom']}>
      <CompareHeader onBackPress={handleClearAndGoBack} fadeStyle={fadeStyle} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <ProductImages
          product1={product1}
          product2={product2}
          fadeStyle={fadeStyle}
        />

        <OverallResult
          product1={product1}
          product2={product2}
          scores={scores}
          fadeStyle={fadeStyle}
          winnerColor={COLOR_CONFIG.winner}
          loserColor={COLOR_CONFIG.loser}
        />

        <CharacteristicsComparison
          char1={char1}
          char2={char2}
          fadeScaleStyle={fadeScaleStyle}
        />

        {/* Legend */}
        {/* <CompareLegend /> */}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})

export default React.memo(CompareDetailScreen)
