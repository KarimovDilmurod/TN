import { useNavigation } from '@react-navigation/native'
import CustomText from 'components/common/CustomText'
import { useAppDispatch, useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useEffect, useState } from 'react'
import { FlatList, TextInput, TouchableOpacity, View } from 'react-native'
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

import { products } from '../Home/data'
import stylesConfig from './Compare.styles'

const CompareScreen = () => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()
  const dispatch = useAppDispatch()

  const selectedProducts = useAppSelector(getSelectedProducts)
  const selectedCount = useAppSelector(getSelectedProductsCount)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (selectedCount === 2) {
      navigation.navigate(R.routes.COMPARE_DETAIL)
    }
  }, [selectedCount, navigation])

  const isSelected = (productId: number) => {
    return selectedProducts.some((p: any) => p.id === productId)
  }

  const handleProductPress = (product: any) => {
    if (isSelected(product.id)) {
      dispatch(removeProductFromCompare(product.id))
    } else {
      if (selectedCount < 2) {
        dispatch(addProductToCompare(product))
      } else {
        // console.log('Already have 2 products selected')
      }
    }
  }

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleClearSearch = () => {
    setSearchQuery('')
  }

  const renderProduct = ({ item }: { item: any }) => {
    const selected = isSelected(item.id)

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.productItem, selected && styles.productItemSelected]}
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
          {item.title}
        </CustomText>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <CustomText size={24} bold color="primaryText">
          Сравнение
        </CustomText>
        <CustomText size={14} color="graySecondaryText" style={styles.subtitle}>
          Выберите 2 товара для сравнения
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
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <R.icons.CloseIcon color={colors.graySecondaryText} size={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Selected Count Indicator */}
      {selectedCount > 0 && (
        <View style={styles.selectedIndicator}>
          <CustomText size={14} color="white">
            Выбрано: {selectedCount}/2
          </CustomText>
        </View>
      )}
      {filteredProducts.length > 0 ? (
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
            Mahsulot topilmadi
          </CustomText>
        </View>
      )}
    </SafeAreaView>
  )
}

export default CompareScreen
