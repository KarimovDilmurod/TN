import React, { useEffect, useRef } from 'react'
import { Animated, ColorValue, View } from 'react-native'
import { s } from 'react-native-size-matters/extend'

interface IProps {
  size?: number
  color?: ColorValue
}

const Loading = (props: IProps) => {
  const { color = '#EE8F00', size = 32 } = props
  const spinValue = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const spinAnimation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    )
    spinAnimation.start()

    return () => spinAnimation.stop()
  }, [spinValue])

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  })

  return (
    <View style={{ width: s(size), height: s(size) }}>
      <Animated.View
        style={{
          width: s(size),
          height: s(size),
          borderWidth: 3,
          borderColor: '#f3f3f3',
          borderTopColor: color,
          borderRadius: s(size) / 2,
          transform: [{ rotate: spin }],
        }}
      />
    </View>
  )
}

export default Loading
