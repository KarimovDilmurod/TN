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

import { CompareHeader, OverallResult, ProductImages } from './components'
import CharacteristicsComparison from './components/CharacteristicsComparison'

interface CompareDetailScreenProps {
  navigation: any
}

const ANIMATION_CONFIG = {
  FADE_DURATION: 800,
  SCALE_DURATION: 700,
} as const

const COLOR_CONFIG = {
  winner: '#42E367',
  loser: '#E34245',
} as const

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
  const chars1 = product1?.characteristics ?? []
  const chars2 = product2?.characteristics ?? []

  const scores = useMemo(() => {
    const score1 = chars1.reduce((sum, c) => sum + c.value, 0)
    const score2 = chars2.reduce((sum, c) => sum + c.value, 0)
    const total = score1 + score2
    const percentage1 = total > 0 ? (score1 / total) * 100 : 50
    const percentage2 = total > 0 ? (score2 / total) * 100 : 50

    return { score1, score2, percentage1, percentage2 }
  }, [chars1, chars2])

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
          chars1={chars1}
          chars2={chars2}
          fadeScaleStyle={fadeScaleStyle}
        />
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
