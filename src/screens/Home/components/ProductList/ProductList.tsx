import { useNavigation } from '@react-navigation/native'
import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { FlatList, TouchableOpacity, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import R from 'res'
import { ProductItem } from 'state/product/types'
import { formatPrice } from 'utils/helpers'

import stylesConfig from './ProductList.styles'

interface ProductListProps {
  data: ProductItem[]
}

const API_HOST = 'https://208c-198-163-195-32.ngrok-free.app'

const ProductList = ({ data }: ProductListProps) => {
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()

  const handleProductPress = (productId: number) => {
    navigation.navigate(R.routes.PRODUCT_DETAIL, { productId })
  }

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http')) {
      return imagePath
    }
    return `${API_HOST}${imagePath}`
  }

  const renderDataItem = ({ item }: { item: ProductItem }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.dataItem}
      onPress={() => handleProductPress(item.id)}>
      <View style={styles.imageContainer}>
        <FastImage
          source={{ uri: getImageUrl(item.image) }}
          style={styles.dataItemImage}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
      <CustomText
        size={14}
        bold
        color="primaryText"
        style={styles.dataItemTitle}>
        {item.name}
      </CustomText>
      <CustomText size={12} bold color="error">
        {formatPrice(item.price)} USD
      </CustomText>
    </TouchableOpacity>
  )

  return (
    <View style={styles.dataSection}>
      <CustomText
        size={16}
        bold
        color="primaryText"
        style={styles.sectionTitle}>
        Товары
      </CustomText>

      <FlatList
        data={data}
        renderItem={renderDataItem}
        numColumns={2}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        contentContainerStyle={styles.dataList}
      />
    </View>
  )
}

export default ProductList
