import React from 'react'
import { ColorValue } from 'react-native'
import { s } from 'react-native-size-matters/extend'
import Svg, { Circle, Line } from 'react-native-svg'

interface IProps {
  color?: ColorValue
  size?: number
}

const SearchIcon = (props: IProps) => {
  const { color = '#1B1726', size = 24 } = props
  return (
    <Svg
      width={s(size)}
      height={s(size)}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <Circle cx="11" cy="11" r="8" />
      <Line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Svg>
  )
}

export default SearchIcon
