import { useNavigation } from '@react-navigation/native'
import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { FlatList, TouchableOpacity, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import R from 'res'

import stylesConfig from './ProductList.styles'

interface ProductItem {
  id: number
  title: string
  price: string
  oldPrice?: string
  discount?: string
  onSale: boolean
  image: string
  images?: string[]
  characteristics: {
    battery: number // mAh
    camera: number // MP
    ram: number // GB
    storage: number // GB
    screen: number // inches
    weight: number // grams
  }
}

interface ProductListProps {
  data: ProductItem[]
}

const ProductList = ({ data }: ProductListProps) => {
  const styles = useStyles(stylesConfig)
  const navigation = useNavigation<any>()

  const handleProductPress = (product: ProductItem) => {
    navigation.navigate(R.routes.PRODUCT_DETAIL, { product })
  }

  const renderDataItem = ({ item }: { item: ProductItem }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.dataItem}
      onPress={() => handleProductPress(item)}>
      <View style={styles.imageContainer}>
        <FastImage
          source={{ uri: item.image }}
          style={styles.dataItemImage}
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
      <CustomText
        size={14}
        bold
        color="primaryText"
        style={styles.dataItemTitle}>
        {item.title}
      </CustomText>
      {item.oldPrice && (
        <CustomText size={12} color="graySecondaryText" style={styles.oldPrice}>
          {item.oldPrice}
        </CustomText>
      )}
      <CustomText size={12} bold color="error">
        {item.price}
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
