import React from 'react'
import { ColorValue } from 'react-native'
import { s } from 'react-native-size-matters/extend'
import Svg, { Circle } from 'react-native-svg'

interface IProps {
  color?: ColorValue
  size?: number
}

const CheckBoxIcon = (props: IProps) => {
  const { color = '#304497', size = 24 } = props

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
      <Circle cx="12" cy="12" r="10" />
    </Svg>
  )
}

export default CheckBoxIcon
