import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, RefreshControl, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { getBannersAction } from 'state/banners/action'
import { getBannersSelector } from 'state/banners/selectors'
import { getProductListAction } from 'state/product/action'
import { getProductSelector } from 'state/product/selectors'

import BannerCarousel from './components/BannerCarousel/BannerCarousel'
import Header from './components/Header/Header'
import ProductList from './components/ProductList/ProductList'
import stylesConfig from './HomeScreen.styles'

const HomeScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const dispatch = useAppDispatch()
  const { products, loading } = useAppSelector(getProductSelector)
  const { banners } = useAppSelector(getBannersSelector)

  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    dispatch(getProductListAction())
    dispatch(getBannersAction())
  }, [dispatch])

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await Promise.all([
      dispatch(getProductListAction()),
      dispatch(getBannersAction()),
    ])
    setRefreshing(false)
  }, [dispatch])

  return (
    <SafeAreaView style={[{ backgroundColor: colors.background }]}>
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <BannerCarousel banners={banners} />

        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <ProductList data={products} />
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

export default HomeScreen
