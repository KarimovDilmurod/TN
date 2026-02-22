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
import { searchProductsAction } from 'state/product/action'
import { getProductSelector } from 'state/product/selectors'
import { productActions } from 'state/product/slice'
import { ProductItem } from 'state/product/types'
import { formatPrice } from 'utils/helpers'

import stylesConfig from './Search.styles'

const API_HOST = 'https://208c-198-163-195-32.ngrok-free.app'

const SearchScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()
  const dispatch = useAppDispatch()
  const { searchResults, searchLoading } = useAppSelector(getProductSelector)
  const [searchQuery, setSearchQuery] = useState('')
  const debounceTimer = useRef<NodeJS.Timeout | null>(null)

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

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
      dispatch(productActions.clearSearchResults())
    }
  }, [dispatch])

  const handleProductPress = (productId: number) => {
    navigation.navigate(R.routes.PRODUCT_DETAIL, { productId })
  }

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http')) {
      return imagePath
    }
    return `${API_HOST}${imagePath}`
  }

  const renderProduct = ({ item }: { item: ProductItem }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.productItem}
        onPress={() => handleProductPress(item.id)}>
        <View style={styles.imageContainer}>
          <FastImage
            source={{ uri: getImageUrl(item.image) }}
            style={styles.productImage}
            resizeMode={FastImage.resizeMode.cover}
          />
        </View>
        <View style={styles.productInfo}>
          <CustomText
            size={14}
            bold
            color="primaryText"
            style={styles.productTitle}>
            {item.name}
          </CustomText>
          <View style={styles.priceContainer}>
            <CustomText size={16} bold color="primaryText">
              {formatPrice(item.price)} USD
            </CustomText>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <CustomText size={24} bold color="primaryText">
          Поиск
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
            autoFocus={true}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <R.icons.CloseIcon color={colors.graySecondaryText} size={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searchQuery.length === 0 ? (
        <View style={styles.emptyContainer}>
          <R.icons.SearchIcon color={colors.graySecondaryText} size={64} />
          <CustomText
            size={17}
            bold
            color="primaryText"
            style={styles.emptyTitle}>
            Найдите нужный товар
          </CustomText>
          <CustomText
            size={14}
            color="graySecondaryText"
            style={styles.emptySubtitle}>
            Введите название товара в поле поиска выше
          </CustomText>
        </View>
      ) : searchLoading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : searchResults.length > 0 ? (
        <FlatList
          data={searchResults}
          renderItem={renderProduct}
          numColumns={2}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <CustomText size={16} color="graySecondaryText">
            Товар не найден
          </CustomText>
          <CustomText
            size={14}
            color="graySecondaryText"
            style={styles.tryAgain}>
            Попробуйте изменить запрос
          </CustomText>
        </View>
      )}
    </SafeAreaView>
  )
}

export default SearchScreen
