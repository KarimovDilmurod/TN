import CustomText from 'components/common/CustomText'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Linking,
  ScrollView,
  TouchableOpacity,
  View,
  ViewToken,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import { s } from 'react-native-size-matters/extend'
import R from 'res'
import { getProductDetailAction } from 'state/product/action'
import { getProductSelector } from 'state/product/selectors'
import { productActions } from 'state/product/slice'
import {
  ProductImage,
  ProductVariant,
  ProductVariantGroup,
} from 'state/product/types'
import { formatPrice } from 'utils/helpers'
import { getImageUrl } from 'utils/imageUrl'

import stylesConfig from './ProductDetailScreen.styles'

const { width: screenWidth, height: screenHeight } = Dimensions.get('window')
const IMAGE_HEIGHT = screenHeight * 0.5
const SUPPORT_PHONE = '+998919799999'

const getVariantId = (variant: ProductVariant) => variant.id

const getVariantLabel = (variant: ProductVariant) =>
  variant.name || variant.value || variant.title || String(variant.id)

const getGroupKey = (group: ProductVariantGroup, index: number) =>
  String(group.id ?? `${group.type}-${index}`)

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

  const handleCallSupport = async () => {
    const phoneUrl = `tel:${SUPPORT_PHONE}`
    const canOpen = await Linking.canOpenURL(phoneUrl)

    if (canOpen) {
      await Linking.openURL(phoneUrl)
    }
  }

  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, number>
  >({})

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setActiveIndex(viewableItems[0].index)
      }
    },
    [],
  )

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current

  const allImages = product?.images?.length
    ? product.images
    : product?.main_image
      ? [{ id: 0, image: product.main_image, product: product.id }]
      : []

  const variantGroups = product?.variant_groups ?? []
  const skus = product?.skus ?? []

  useEffect(() => {
    const groups = product?.variant_groups ?? []

    if (!groups.length) {
      setSelectedVariants(prev => {
        if (Object.keys(prev).length === 0) {
          return prev
        }
        return {}
      })
      return
    }

    const defaults: Record<string, number> = {}

    groups.forEach((group, index) => {
      const firstVariant = group.variants?.[0]
      if (!firstVariant) {
        return
      }

      defaults[getGroupKey(group, index)] = getVariantId(firstVariant)
    })

    setSelectedVariants(prev => {
      const prevKeys = Object.keys(prev)
      const nextKeys = Object.keys(defaults)

      if (prevKeys.length !== nextKeys.length) {
        return defaults
      }

      const hasChanged = nextKeys.some(key => prev[key] !== defaults[key])
      return hasChanged ? defaults : prev
    })
  }, [product?.id, product?.variant_groups])

  const selectedVariantIds = useMemo(
    () => Object.values(selectedVariants).filter(Boolean),
    [selectedVariants],
  )

  const selectedSku = useMemo(() => {
    if (!skus.length || !selectedVariantIds.length) {
      return null
    }

    const exactMatch = skus.find(
      sku =>
        sku.variant_ids.length === selectedVariantIds.length &&
        selectedVariantIds.every(variantId =>
          sku.variant_ids.includes(variantId),
        ),
    )

    if (exactMatch) {
      return exactMatch
    }

    return skus.find(sku =>
      selectedVariantIds.every(variantId =>
        sku.variant_ids.includes(variantId),
      ),
    )
  }, [selectedVariantIds, skus])

  const resolvedPrice = selectedSku?.price ?? product?.price ?? 0
  const resolvedStockCount =
    selectedSku?.stock_count ?? product?.stock_count ?? 0

  const renderImageItem = useCallback(
    ({ item }: { item: ProductImage }) => (
      <FastImage
        source={{ uri: getImageUrl(item.image) }}
        style={{ width: screenWidth, height: IMAGE_HEIGHT }}
        resizeMode={FastImage.resizeMode.cover}
      />
    ),
    [],
  )

  const onSelectVariant = useCallback((groupKey: string, variantId: number) => {
    setSelectedVariants(prev => ({
      ...prev,
      [groupKey]: variantId,
    }))
  }, [])

  if (detailLoading || !product) {
    return (
      <SafeAreaView style={[styles.container, styles.loadingState]}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}>
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <FlatList
            data={allImages}
            renderItem={renderImageItem}
            keyExtractor={item => item.id.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
          />

          {allImages.length > 1 && (
            <View style={styles.imageIndicators}>
              {allImages.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.indicator,
                    index === activeIndex
                      ? styles.indicatorActive
                      : styles.indicatorInactive,
                  ]}
                />
              ))}
            </View>
          )}

          <SafeAreaView edges={['bottom']} style={styles.backButtonContainer}>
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
            <CustomText size={24} bold color="grayText">
              {formatPrice(String(resolvedPrice ?? 0))} USD
            </CustomText>
          </View>

          {variantGroups.length > 0 && (
            <View style={styles.section}>
              <CustomText
                size={16}
                bold
                color="primaryText"
                style={styles.sectionTitle}>
                Варианты
              </CustomText>

              {variantGroups.map((group, groupIndex) => {
                const groupKey = getGroupKey(group, groupIndex)
                const groupVariants = group.variants ?? []

                return (
                  <View key={groupKey} style={styles.variantGroupContainer}>
                    <CustomText
                      size={14}
                      bold
                      color="primaryText"
                      style={styles.variantGroupTitle}>
                      {group.type}
                    </CustomText>

                    <View style={styles.variantList}>
                      {groupVariants.map(variant => {
                        const variantId = getVariantId(variant)
                        const isSelected =
                          selectedVariants[groupKey] === variantId

                        return (
                          <TouchableOpacity
                            key={`${groupKey}-${variantId}`}
                            style={[
                              styles.variantItem,
                              isSelected && styles.variantItemSelected,
                            ]}
                            onPress={() => onSelectVariant(groupKey, variantId)}
                            activeOpacity={0.8}>
                            <CustomText
                              size={13}
                              bold={isSelected}
                              color={isSelected ? 'white' : 'primaryText'}>
                              {getVariantLabel(variant)}
                            </CustomText>
                          </TouchableOpacity>
                        )
                      })}
                    </View>
                  </View>
                )
              })}
            </View>
          )}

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
              <CustomText
                size={14}
                color="graySecondaryText"
                style={styles.characteristicLabel}>
                Остаток:
              </CustomText>
              <CustomText
                size={14}
                bold
                color="primaryText"
                style={styles.characteristicValue}>
                {resolvedStockCount} шт
              </CustomText>
            </View>
            {product.characteristics?.map(char => (
              <View key={char.id} style={styles.characteristicRow}>
                <CustomText
                  size={12}
                  color="graySecondaryText"
                  style={styles.characteristicLabel}>
                  {char.field.name}:
                </CustomText>
                <CustomText
                  size={13}
                  bold
                  color="primaryText"
                  style={styles.characteristicValue}>
                  {char.value_text}
                </CustomText>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomContainer,
          { backgroundColor: colors.background },
        ]}>
        <TouchableOpacity
          style={[styles.addToCartButton, styles.supportButton]}
          onPress={handleCallSupport}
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
