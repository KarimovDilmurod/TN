import React from 'react'
import { ColorValue } from 'react-native'
import { s } from 'react-native-size-matters/extend'
import Svg, { Circle, Path } from 'react-native-svg'

interface IProps {
  color?: ColorValue
  size?: number
  strokeWidth?: string
}

const InProgressIcon = (props: IProps) => {
  const { color = '#fff', size = 54 } = props

  return (
    <Svg
      width={s(size)}
      height={s(size)}
      viewBox="0 0 54 54"
      fill="none"
      {...props}>
      <Circle cx={27} cy={27} r={27} fill={color} opacity={0.1} />
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M25.168 38.405c-1.16-.264-2.275-.7-3.307-1.292M30.501 15a12.004 12.004 0 0 1 0 23.405M17.94 33.493a12 12 0 0 1-1.636-3.456M16 24.703a11.966 11.966 0 0 1 1.2-3.567l.225-.407m3.619-3.921A12 12 0 0 1 25.168 15"
      />
    </Svg>
  )
}

export default InProgressIcon
