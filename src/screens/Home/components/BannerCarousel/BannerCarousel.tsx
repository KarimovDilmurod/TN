import CustomText from 'components/common/CustomText'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React, { useState } from 'react'
import { Dimensions, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import Carousel from 'react-native-reanimated-carousel'
import { s } from 'react-native-size-matters/extend'

import stylesConfig from './BannerCarousel.styles'

const { width: screenWidth } = Dimensions.get('window')

interface BannerItem {
  id: number
  title: string
  subtitle: string
  image: string
}

interface BannerCarouselProps {
  banners: BannerItem[]
}

const BannerCarousel = ({ banners }: BannerCarouselProps) => {
  const colors = useColors()
  const styles = useStyles(stylesConfig)
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  const renderBanner = ({ item }: { item: BannerItem }) => (
    <View style={styles.bannerContainer}>
      <FastImage
        source={{ uri: item.image }}
        style={styles.bannerImage}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.bannerOverlay}>
        <CustomText size={16} bold color="white" style={styles.bannerTitle}>
          {item.title}
        </CustomText>
        <CustomText size={14} color="white" style={styles.bannerSubtitle}>
          {item.subtitle}
        </CustomText>
      </View>
    </View>
  )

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
