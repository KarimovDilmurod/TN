// import ValidationError from 'components/common/ValidationError'
import { useField, useFormikContext } from 'formik'
import { useColors } from 'hooks/useColors'
import useSmartNavigation from 'hooks/useSmartNavigation'
import { useStyles } from 'hooks/useStyles'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Text } from 'react-native'
import { TextInput, TextInputProps, View } from 'react-native'
import MaskInput from 'react-native-mask-input'
import R from 'res'

import stylesConfig from './OptInput.styles'

export interface IInputProps extends TextInputProps {
  name: string
  label?: string | React.ReactNode
  validate?: (value: string) => string | undefined
  inputStyle?: Object
  hideError?: boolean
  error?: string
  onSubmit?: () => void
}

const OptInput = ({
  label,
  name,
  validate,
  placeholderTextColor,
  style,
  inputStyle,
  hideError,
  error: propsError,
  onSubmit,
  ...attributes
}: IInputProps) => {
  const styles = useStyles(stylesConfig)
  const [field, meta, helpers] = useField({ name, validate })
  const { navigate } = useSmartNavigation()
  const colors = useColors()
  const [leftFocus, setLeftFocus] = useState(false)
  const ref = useRef<TextInput>(null)
  const { submitCount } = useFormikContext()

  const onFocus = useCallback(() => {
    setLeftFocus(false)
    helpers.setTouched(true)
  }, [])

  const onBlur = useCallback(() => {
    setLeftFocus(true)
  }, [])

  const onChangeText = useCallback(async (value: string) => {
    helpers.setValue(value)
  }, [])

  // const onClear = useCallback(() => {
  //   helpers.setValue('')
  // }, [helpers])

  useEffect(() => {
    if (String(field.value).length > 6) {
      if (onSubmit) {
        onSubmit()
      } else {
        navigate(R.routes.SCREEN_CREATE_PASSWORD)
      }
    }
  }, [field.value])

  const error = meta.error || propsError
  const showError = (submitCount || leftFocus) && error && !hideError

  return (
    <View style={[styles.content, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <MaskInput
        mask={[/\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/]}
        ref={ref}
        placeholderFillCharacter={''}
        keyboardType={'number-pad'}
        value={String(field.value)}
        style={[
          styles.input,
          {
            color: showError ? 'red' : 'black',
            paddingVertical: 0,
          },
          ,
          inputStyle,
        ]}
        placeholderTextColor={
          placeholderTextColor ? placeholderTextColor : colors.border
        }
        onFocus={onFocus}
        onBlur={onBlur}
        onChangeText={onChangeText}
        {...attributes}
      />

      {/* {showError && <ValidationError errorText={error} />} */}
    </View>
  )
}

export default OptInput
