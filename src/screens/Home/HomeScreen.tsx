import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import BannerCarousel from './components/BannerCarousel/BannerCarousel'
import Header from './components/Header/Header'
import ProductList from './components/ProductList/ProductList'
import { banners, products } from './data'
import stylesConfig from './HomeScreen.styles'

const HomeScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)

  return (
    <SafeAreaView style={[{ backgroundColor: colors.background }]}>
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <BannerCarousel banners={banners} />

        {/* Product List */}
        <ProductList data={products} />
      </ScrollView>
    </SafeAreaView>
  )
}

export default HomeScreen
