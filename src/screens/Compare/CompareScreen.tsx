import { useNavigation } from '@react-navigation/native'
import CustomText from 'components/common/CustomText'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import R from 'res'
import {
  getSelectedProducts,
  getSelectedProductsCount,
} from 'state/compare/selectors'
import {
  addProductToCompare,
  removeProductFromCompare,
} from 'state/compare/slice'
import {
  getProductListAction,
  searchProductsAction,
} from 'state/product/action'
import { getProductSelector } from 'state/product/selectors'
import { productActions } from 'state/product/slice'
import { ProductItem } from 'state/product/types'

import stylesConfig from './Compare.styles'

const API_HOST = 'https://208c-198-163-195-32.ngrok-free.app'

const CompareScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()
  const dispatch = useAppDispatch()

  const selectedProducts = useAppSelector(getSelectedProducts)
  const selectedCount = useAppSelector(getSelectedProductsCount)
  const { products, loading, searchResults, searchLoading } =
    useAppSelector(getProductSelector)

  const [searchQuery, setSearchQuery] = useState('')
  const debounceTimer = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    dispatch(getProductListAction())
  }, [dispatch])

  useEffect(() => {
    if (selectedCount === 2) {
      navigation.navigate(R.routes.COMPARE_DETAIL)
    }
  }, [selectedCount, navigation])

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
      dispatch(productActions.clearSearchResults())
    }
  }, [dispatch])

  const handleSearch = useCallback(
    (query: string) => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
      debounceTimer.current = setTimeout(() => {
        if (query.trim().length > 0) {
          dispatch(searchProductsAction({ search: query.trim() }))
        } else {
          dispatch(productActions.clearSearchResults())
        }
      }, 500)
    },
    [dispatch],
  )

  const handleChangeText = (text: string) => {
    setSearchQuery(text)
    handleSearch(text)
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    dispatch(productActions.clearSearchResults())
  }

  const isSelected = (productId: number) => {
    return selectedProducts.some((p: any) => p.id === productId)
  }

  const handleProductPress = (product: ProductItem) => {
    if (isSelected(product.id)) {
      dispatch(removeProductFromCompare(product.id))
    } else {
      if (selectedCount < 2) {
        dispatch(addProductToCompare(product))
      }
    }
  }

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http')) {
      return imagePath
    }
    return `${API_HOST}${imagePath}`
  }

  const displayProducts =
    searchQuery.trim().length > 0 ? searchResults : products
  const isLoading = searchQuery.trim().length > 0 ? searchLoading : loading

  const renderProduct = ({ item }: { item: ProductItem }) => {
    const selected = isSelected(item.id)

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.productItem, selected && styles.productItemSelected]}
        onPress={() => handleProductPress(item)}>
        <View style={styles.imageContainer}>
          <FastImage
            source={{ uri: getImageUrl(item.image) }}
            style={styles.productImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          {selected && (
            <View style={styles.selectedBadge}>
              <R.icons.ActiveCheckBoxIcon
                size={28}
                color={colors.graySecondaryText}
              />
            </View>
          )}
        </View>
        <CustomText
          size={14}
          bold
          color="primaryText"
          style={styles.productTitle}>
          {item.name}
        </CustomText>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <CustomText size={24} bold color="primaryText">
          Сравнение
        </CustomText>
        <CustomText size={14} color="graySecondaryText" style={styles.subtitle}>
          Выберите 2 товара для сравнения
        </CustomText>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <R.icons.SearchIcon color={colors.graySecondaryText} size={20} />
          <TextInput
            style={[styles.searchInput, { color: colors.primaryText }]}
            placeholder="Поиск товаров..."
            placeholderTextColor={colors.graySecondaryText}
            value={searchQuery}
            onChangeText={handleChangeText}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <R.icons.CloseIcon color={colors.graySecondaryText} size={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {selectedCount > 0 && (
        <View style={styles.selectedIndicator}>
          <CustomText size={14} color="white">
            Выбрано: {selectedCount}/2
          </CustomText>
        </View>
      )}

      {isLoading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : displayProducts.length > 0 ? (
        <FlatList
          data={displayProducts}
          renderItem={renderProduct}
          numColumns={2}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <CustomText size={16} color="graySecondaryText">
            Mahsulot topilmadi
          </CustomText>
        </View>
      )}
    </SafeAreaView>
  )
}

export default CompareScreen
