import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { getBannersAction } from 'state/banners/action'
import { getBannersSelector } from 'state/banners/selectors'
import { getCategoryListAction } from 'state/category/action'
import { getCategorySelector } from 'state/category/selectors'
import { getProductListAction } from 'state/product/action'
import { getProductSelector } from 'state/product/selectors'
import { productActions } from 'state/product/slice'

import BannerCarousel from './components/BannerCarousel/BannerCarousel'
import CategoryFilterSheet from './components/CategoryFilterSheet/CategoryFilterSheet'
import Header from './components/Header/Header'
import ProductList from './components/ProductList/ProductList'
import stylesConfig from './HomeScreen.styles'

const HomeScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const dispatch = useAppDispatch()
  const { products, loading, loadingMore, page, hasMore } =
    useAppSelector(getProductSelector)
  const { banners } = useAppSelector(getBannersSelector)
  const { categories, loading: categoriesLoading } =
    useAppSelector(getCategorySelector)

  const [refreshing, setRefreshing] = useState(false)
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  )
  const categoryBottomSheetRef = useRef<BottomSheetModalMethods>(null)
  const loadMoreLockRef = useRef(false)

  useEffect(() => {
    dispatch(getBannersAction())
    dispatch(getCategoryListAction({ page: 1 }))
  }, [dispatch])

  useEffect(() => {
    dispatch(productActions.resetProductsPagination())
    dispatch(
      getProductListAction({
        page: 1,
        category: selectedCategoryId ?? undefined,
      }),
    )
  }, [dispatch, selectedCategoryId])

  const onLoadMoreProducts = useCallback(() => {
    if (loading || loadingMore || !hasMore || loadMoreLockRef.current) {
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
  }, [dispatch, hasMore, loading, loadingMore, page, selectedCategoryId])

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { layoutMeasurement, contentOffset, contentSize } =
        event.nativeEvent
      const isNearBottom =
        layoutMeasurement.height + contentOffset.y >= contentSize.height - 32

      if (isNearBottom) {
        onLoadMoreProducts()
      }
    },
    [onLoadMoreProducts],
  )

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

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await Promise.all([
      dispatch(
        getProductListAction({
          page: 1,
          category: selectedCategoryId ?? undefined,
        }),
      ),
      dispatch(getBannersAction()),
      dispatch(getCategoryListAction({ page: 1 })),
    ])
    setRefreshing(false)
  }, [dispatch, selectedCategoryId])

  return (
    <SafeAreaView style={[{ backgroundColor: colors.background }]}>
      <Header onFilterPress={onOpenCategoryFilter} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <BannerCarousel banners={banners} />

        {loading ? (
          <ActivityIndicator size="large" style={styles.productsLoading} />
        ) : (
          <ProductList data={products} />
        )}

        {loadingMore && (
          <ActivityIndicator size="small" style={styles.loadingMoreIndicator} />
        )}
      </ScrollView>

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

export default HomeScreen
