import React from 'react'
import { ColorValue } from 'react-native'
import { s } from 'react-native-size-matters/extend'
import Svg, { Path, Polyline } from 'react-native-svg'

interface IProps {
  color?: ColorValue
  size?: number
}

const ActiveCheckBoxIcon = (props: IProps) => {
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
      <Path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <Polyline points="22 4 12 14.01 9 11.01" />
    </Svg>
  )
}

export default ActiveCheckBoxIcon
