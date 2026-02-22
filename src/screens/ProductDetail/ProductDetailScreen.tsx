import CustomText from 'components/common/CustomText'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useEffect } from 'react'
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import { s } from 'react-native-size-matters/extend'
import R from 'res'
import { getProductDetailAction } from 'state/product/action'
import { getProductSelector } from 'state/product/selectors'
import { productActions } from 'state/product/slice'
import { formatPrice } from 'utils/helpers'

import stylesConfig from './ProductDetailScreen.styles'

const { width: screenWidth, height: screenHeight } = Dimensions.get('window')

const API_HOST = 'https://208c-198-163-195-32.ngrok-free.app'

interface ProductDetailScreenProps {
  route: {
    params: {
      productId: number
    }
  }
  navigation: any
}

const ProductDetailScreen = ({
  route,
  navigation,
}: ProductDetailScreenProps) => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const dispatch = useAppDispatch()
  const { selectedProduct: product, detailLoading } =
    useAppSelector(getProductSelector)

  const { productId } = route.params

  useEffect(() => {
    dispatch(getProductDetailAction(productId))
    return () => {
      dispatch(productActions.clearSelectedProduct())
    }
  }, [dispatch, productId])

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http')) {
      return imagePath
    }
    return `${API_HOST}${imagePath}`
  }

  if (detailLoading || !product) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <FastImage
            source={{ uri: getImageUrl(product.image) }}
            style={{
              width: screenWidth,
              height: screenHeight * 0.6,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />

          <SafeAreaView edges={['top']} style={styles.backButtonContainer}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}>
              <R.icons.CarrotIcon direction="left" color="#fff" size={s(22)} />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View style={styles.infoContainer}>
          <CustomText size={24} bold color="primaryText" style={styles.title}>
            {product.name}
          </CustomText>

          <View style={styles.priceContainer}>
            <CustomText size={24} bold color="error">
              {formatPrice(product.price)} USD
            </CustomText>
          </View>

          <View style={styles.section}>
            <CustomText
              size={16}
              bold
              color="primaryText"
              style={styles.sectionTitle}>
              Описание
            </CustomText>
            <CustomText
              size={14}
              color="graySecondaryText"
              style={styles.description}>
              {product.description}
            </CustomText>
          </View>

          <View style={styles.section}>
            <CustomText
              size={16}
              bold
              color="primaryText"
              style={styles.sectionTitle}>
              Характеристики
            </CustomText>
            <View style={styles.characteristicRow}>
              <CustomText size={14} color="graySecondaryText">
                Остаток:
              </CustomText>
              <CustomText size={14} bold color="primaryText">
                {product.stock_count} шт
              </CustomText>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomContainer,
          { backgroundColor: colors.background },
        ]}>
        <TouchableOpacity
          style={[styles.addToCartButton, { backgroundColor: '#45474b' }]}
          activeOpacity={0.8}>
          <CustomText size={16} bold color="white">
            Связываться с нами
          </CustomText>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default ProductDetailScreen
