import CustomText from 'components/common/CustomText'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useState } from 'react'
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import Carousel from 'react-native-reanimated-carousel'
import { SafeAreaView } from 'react-native-safe-area-context'
import { s } from 'react-native-size-matters/extend'
import R from 'res'

import stylesConfig from './ProductDetailScreen.styles'

const { width: screenWidth, height: screenHeight } = Dimensions.get('window')

interface ProductDetailScreenProps {
  route: {
    params: {
      product: {
        id: number
        title: string
        price: string
        oldPrice?: string
        discount?: string
        onSale: boolean
        image: string
        images?: string[]
      }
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
  const { product } = route.params
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const productImages = product.images || [product.image]

  const renderImage = ({ item }: { item: string }) => (
    <FastImage
      source={{ uri: item }}
      style={styles.productImage}
      resizeMode={FastImage.resizeMode.cover}
    />
  )

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['bottom']}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Carousel
            loop={false}
            width={screenWidth}
            height={screenHeight * 0.6}
            data={productImages}
            renderItem={renderImage}
            onSnapToItem={index => setCurrentImageIndex(index)}
            pagingEnabled
          />

          {product.onSale && (
            <View style={styles.saleBadge}>
              <CustomText size={14} bold color="black">
                {product.discount}
              </CustomText>
            </View>
          )}

          {productImages.length > 1 && (
            <View style={styles.imageIndicators}>
              {productImages.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.indicator,
                    {
                      backgroundColor:
                        index === currentImageIndex ? '#45474b' : '#d0d0d0',
                    },
                  ]}
                />
              ))}
            </View>
          )}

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
            {product.title}
          </CustomText>

          <View style={styles.priceContainer}>
            {product.oldPrice && (
              <CustomText
                size={16}
                color="graySecondaryText"
                style={styles.oldPrice}>
                {product.oldPrice}
              </CustomText>
            )}
            <CustomText size={24} bold color="error">
              {product.price}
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
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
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
                Бренд:
              </CustomText>
              <CustomText size={14} bold color="primaryText">
                Apple
              </CustomText>
            </View>
            <View style={styles.characteristicRow}>
              <CustomText size={14} color="graySecondaryText">
                Модель:
              </CustomText>
              <CustomText size={14} bold color="primaryText">
                iPhone 16 Pro
              </CustomText>
            </View>
            <View style={styles.characteristicRow}>
              <CustomText size={14} color="graySecondaryText">
                Цвет:
              </CustomText>
              <CustomText size={14} bold color="primaryText">
                Черный
              </CustomText>
            </View>
            <View style={styles.characteristicRow}>
              <CustomText size={14} color="graySecondaryText">
                Память:
              </CustomText>
              <CustomText size={14} bold color="primaryText">
                256 GB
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
