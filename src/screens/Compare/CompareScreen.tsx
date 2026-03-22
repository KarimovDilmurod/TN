import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { useNavigation } from '@react-navigation/native'
import CustomText from 'components/common/CustomText'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import { s } from 'react-native-size-matters/extend'
import R from 'res'
import { getCategoryListAction } from 'state/category/action'
import { getCategorySelector } from 'state/category/selectors'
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
import { getImageUrl } from 'utils/imageUrl'

import CategoryFilterSheet from '../Home/components/CategoryFilterSheet/CategoryFilterSheet'
import stylesConfig from './Compare.styles'

const CompareScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()
  const dispatch = useAppDispatch()

  const selectedProducts = useAppSelector(getSelectedProducts)
  const selectedCount = useAppSelector(getSelectedProductsCount)
  const {
    products,
    loading,
    loadingMore,
    searchResults,
    searchLoading,
    page,
    hasMore,
  } = useAppSelector(getProductSelector)
  const { categories, loading: categoriesLoading } =
    useAppSelector(getCategorySelector)

  const [searchQuery, setSearchQuery] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  )
  const debounceTimer = useRef<NodeJS.Timeout | null>(null)
  const categoryBottomSheetRef = useRef<BottomSheetModalMethods>(null)
  const loadMoreLockRef = useRef(false)

  useEffect(() => {
    dispatch(getCategoryListAction({ page: 1 }))
  }, [dispatch])

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      dispatch(
        searchProductsAction({
          search: searchQuery.trim(),
          category: selectedCategoryId ?? undefined,
        }),
      )
      return
    }

    dispatch(productActions.resetProductsPagination())
    dispatch(
      getProductListAction({
        page: 1,
        category: selectedCategoryId ?? undefined,
      }),
    )
  }, [dispatch, searchQuery, selectedCategoryId])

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
          dispatch(
            searchProductsAction({
              search: query.trim(),
              category: selectedCategoryId ?? undefined,
            }),
          )
        } else {
          dispatch(productActions.clearSearchResults())
        }
      }, 500)
    },
    [dispatch, selectedCategoryId],
  )

  const handleChangeText = (text: string) => {
    setSearchQuery(text)
    handleSearch(text)
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    dispatch(productActions.clearSearchResults())
    dispatch(productActions.resetProductsPagination())
    dispatch(
      getProductListAction({
        page: 1,
        category: selectedCategoryId ?? undefined,
      }),
    )
  }

  const onOpenCategoryFilter = () => {
    const modal = categoryBottomSheetRef.current
    modal?.present()
    requestAnimationFrame(() => {
      const modalRef = modal as any
      modalRef?.snapToIndex?.(0)
    })
  }

  const onSelectCategory = useCallback((categoryId: number | null) => {
    setSelectedCategoryId(categoryId)
    categoryBottomSheetRef.current?.dismiss()
  }, [])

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

  const displayProducts =
    searchQuery.trim().length > 0 ? searchResults : products
  const isLoading = searchQuery.trim().length > 0 ? searchLoading : loading
  const isSearchMode = searchQuery.trim().length > 0

  const onLoadMoreProducts = useCallback(() => {
    if (
      isSearchMode ||
      loading ||
      loadingMore ||
      !hasMore ||
      loadMoreLockRef.current
    ) {
      return
    }
    loadMoreLockRef.current = true

    dispatch(
      getProductListAction({
        page: page + 1,
        category: selectedCategoryId ?? undefined,
        append: true,
      }),
    ).finally(() => {
      loadMoreLockRef.current = false
    })
  }, [
    dispatch,
    hasMore,
    isSearchMode,
    loading,
    loadingMore,
    page,
    selectedCategoryId,
  ])

  const onRefresh = useCallback(async () => {
    setRefreshing(true)

    if (isSearchMode) {
      await dispatch(
        searchProductsAction({
          search: searchQuery.trim(),
          category: selectedCategoryId ?? undefined,
        }),
      )
    } else {
      dispatch(productActions.resetProductsPagination())
      await dispatch(
        getProductListAction({
          page: 1,
          category: selectedCategoryId ?? undefined,
        }),
      )
    }

    setRefreshing(false)
  }, [dispatch, isSearchMode, searchQuery, selectedCategoryId])

  const renderProduct = ({ item }: { item: ProductItem }) => {
    const selected = isSelected(item.id)

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.productItem, selected && styles.productItemSelected]}
        onPress={() => handleProductPress(item)}>
        <View style={styles.imageContainer}>
          <FastImage
            source={{ uri: getImageUrl(item.main_image) }}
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
        <View style={styles.headerTopRow}>
          <CustomText size={24} bold color="primaryText">
            Сравнение
          </CustomText>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={onOpenCategoryFilter}>
            <R.icons.FilterIcon color={colors.primaryText} size={s(20)} />
          </TouchableOpacity>
        </View>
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
        <ActivityIndicator size="large" style={styles.productsLoading} />
      ) : displayProducts.length > 0 ? (
        <FlatList
          data={displayProducts}
          renderItem={renderProduct}
          numColumns={2}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          onEndReached={onLoadMoreProducts}
          onEndReachedThreshold={0.2}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListFooterComponent={
            loadingMore && !isSearchMode ? (
              <ActivityIndicator
                size="small"
                style={styles.loadingMoreIndicator}
              />
            ) : null
          }
        />
      ) : (
        <View style={styles.emptyContainer}>
          <CustomText size={16} color="graySecondaryText">
            Mahsulot topilmadi
          </CustomText>
        </View>
      )}

      <CategoryFilterSheet
        innerRef={categoryBottomSheetRef}
        categories={categories}
        categoriesLoading={categoriesLoading}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={onSelectCategory}
      />
    </SafeAreaView>
  )
}

export default CompareScreen
