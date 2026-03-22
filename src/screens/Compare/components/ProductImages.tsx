import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { View } from 'react-native'
import FastImage from 'react-native-fast-image'
import Animated from 'react-native-reanimated'
import { s } from 'react-native-size-matters/extend'
import { TProduct } from 'state/compare/types'
import { createStyles } from 'utils/createStyles'
import { getImageUrl } from 'utils/imageUrl'

interface ProductImagesProps {
  product1: TProduct
  product2: TProduct
  fadeStyle: any
}

const ProductImages = ({
  product1,
  product2,
  fadeStyle,
}: ProductImagesProps) => {
  const styles = useStyles(stylesConfig)

  return (
    <Animated.View style={[styles.imagesContainer, fadeStyle]}>
      <View style={styles.productImageWrapper}>
        <FastImage
          source={{ uri: getImageUrl(product1.main_image) }}
          style={styles.productImage}
          resizeMode={FastImage.resizeMode.contain}
        />
      </View>

      <View style={styles.productImageWrapper}>
        <FastImage
          source={{ uri: getImageUrl(product2.main_image) }}
          style={styles.productImage}
          resizeMode={FastImage.resizeMode.contain}
        />
      </View>
    </Animated.View>
  )
}

const stylesConfig = createStyles(() => ({
  imagesContainer: {
    flexDirection: 'row',
    paddingHorizontal: s(20),
    paddingTop: s(20),
    gap: s(16),
  },
  productImageWrapper: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: s(8),
    padding: s(10),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: s(200),
  },
}))

export default React.memo(ProductImages)
