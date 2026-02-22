import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useState } from 'react'
import { Dimensions, Linking, TouchableOpacity, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import Carousel from 'react-native-reanimated-carousel'
import { s } from 'react-native-size-matters/extend'
import { BannerItem } from 'state/banners/types'

import stylesConfig from './BannerCarousel.styles'

const { width: screenWidth } = Dimensions.get('window')

interface BannerCarouselProps {
  banners: BannerItem[]
}

const BannerCarousel = ({ banners }: BannerCarouselProps) => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  const handleBannerPress = useCallback((link: string) => {
    if (link) {
      Linking.openURL(link)
    }
  }, [])

  const renderBanner = ({ item }: { item: BannerItem }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => handleBannerPress(item.link)}
      style={styles.bannerContainer}>
      <FastImage
        source={{ uri: item.image }}
        style={styles.bannerImage}
        resizeMode={FastImage.resizeMode.cover}
      />
    </TouchableOpacity>
  )

  if (banners.length === 0) {
    return null
  }

  return (
    <View style={styles.bannerSection}>
      <Carousel
        loop
        width={screenWidth}
        height={s(200)}
        autoPlay={true}
        autoPlayInterval={3000}
        data={banners}
        scrollAnimationDuration={700}
        renderItem={renderBanner}
        onSnapToItem={index => setCurrentBannerIndex(index)}
      />

      <View style={styles.bannerIndicators}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              {
                backgroundColor:
                  index === currentBannerIndex ? '#45474b' : colors.border,
              },
            ]}
          />
        ))}
      </View>
    </View>
  )
}

export default BannerCarousel
