import { useNavigation } from '@react-navigation/native'
import CustomText from 'components/common/CustomText'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useState } from 'react'
import { FlatList, TextInput, TouchableOpacity, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import R from 'res'

import { products } from '../Home/data'
import stylesConfig from './Search.styles'

const SearchScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleClearSearch = () => {
    setSearchQuery('')
  }

  const handleProductPress = (product: any) => {
    navigation.navigate(R.routes.PRODUCT_DETAIL, { product })
  }

  const renderProduct = ({ item }: { item: any }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.productItem}
        onPress={() => handleProductPress(item)}>
        <View style={styles.imageContainer}>
          <FastImage
            source={{ uri: item.image }}
            style={styles.productImage}
            resizeMode={FastImage.resizeMode.contain}
          />
          {item.onSale && (
            <View style={styles.saleBadge}>
              <CustomText size={12} bold color="black">
                {item.discount}
              </CustomText>
            </View>
          )}
        </View>
        <View style={styles.productInfo}>
          <CustomText
            size={14}
            bold
            color="primaryText"
            style={styles.productTitle}>
            {item.title}
          </CustomText>
          <View style={styles.priceContainer}>
            {item.onSale && (
              <CustomText
                size={12}
                color="graySecondaryText"
                style={styles.oldPrice}>
                {item.oldPrice}
              </CustomText>
            )}
            <CustomText size={16} bold color="primaryText">
              {item.price}
            </CustomText>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <CustomText size={24} bold color="primaryText">
          Поиск
        </CustomText>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <R.icons.SearchIcon color={colors.graySecondaryText} size={20} />
          <TextInput
            style={[styles.searchInput, { color: colors.primaryText }]}
            placeholder="Поиск товаров..."
            placeholderTextColor={colors.graySecondaryText}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus={true}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <R.icons.CloseIcon color={colors.graySecondaryText} size={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Results */}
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
      ) : filteredProducts.length > 0 ? (
        <FlatList
          data={filteredProducts}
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
