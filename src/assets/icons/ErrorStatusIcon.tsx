import React from 'react'
import { ColorValue } from 'react-native'
import { s } from 'react-native-size-matters/extend'
import Svg, { Circle, Path } from 'react-native-svg'

interface IProps {
  color?: ColorValue
  size?: number
  strokeWidth?: string
}

const ErrorStatusIcon = (props: IProps) => {
  const { color = '#fff', size = 54 } = props

  return (
    <Svg width={s(size)} height={s(size)} fill="none" {...props}>
      <Circle cx={27} cy={27} r={27} fill={color} opacity={0.1} />
      <Path
        fill={color}
        fillRule="evenodd"
        d="M34.293 35.707a1 1 0 0 0 1.414-1.414L28.414 27l7.293-7.292a1 1 0 0 0-1.414-1.415L27 25.586l-7.293-7.293a1 1 0 0 0-1.414 1.414L25.586 27l-7.293 7.293a1 1 0 0 0 1.414 1.415L27 28.415l7.293 7.292Z"
        clipRule="evenodd"
      />
    </Svg>
  )
}

export default ErrorStatusIcon
