import { BottomSheetTextInput } from '@gorhom/bottom-sheet'
import { useField, useFormikContext } from 'formik'
import { useAppSelector } from 'hooks/redux'
import { useColors } from 'hooks/useColors.ts'
import { useStyles } from 'hooks/useStyles'
import React, { ReactElement, useCallback, useState } from 'react'
import { TextInput, TextInputProps, View } from 'react-native'
import R from 'res'
import { getUserSelector } from 'state/user/selectors'

import CustomText from '../CustomText'
import CustomTouchable from '../CustomTouchable'
import FormButton from '../FormButton/FormButton'
import stylesConfig from './InputField.styles'

export interface IInputSmallProps extends TextInputProps {
  name: string
  validate?: (value: string) => string | undefined
  innerRef?: React.RefObject<TextInput>
  inputStyle?: Object
  label?: string
  labelStyle?: Object
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  disabled?: boolean
  hideError?: boolean
  bottomSheetInput?: boolean
  immediatelyShowError?: boolean
  textType?: 'bold' | 'regular'
  hideButton?: boolean
  ticker?: string
  buyMaxValue?: boolean
  hideMaxBtn?: boolean
}

export const InputField = (props: IInputSmallProps) => {
  const {
    name,
    label,
    innerRef,
    labelStyle,
    // leftIcon,
    // rightIcon,
    bottomSheetInput = false,
    placeholderTextColor,
    disabled,
    editable,
    inputStyle,
    hideError,
    immediatelyShowError = false,
    textType = 'regular',
    style,
    ticker,
    hideButton = false,
    buyMaxValue = false,
    hideMaxBtn = false,
    validate,
    ...attributes
  } = props
  const styles = useStyles(stylesConfig)

  const colors = useColors()
  const [leftFocus, setLeftFocus] = useState(false)
  const { submitCount } = useFormikContext()
  const { user } = useAppSelector(getUserSelector)

  const balanceAmount =
    user?.accountBalance?.crypto?.[
      ticker as keyof typeof user.accountBalance.crypto
    ]
  const maxAmount = buyMaxValue
    ? user?.accountBalance.fiat
    : balanceAmount || '0'

  const [field, meta, helpers] = useField({
    name,
    validate,
  })

  const onPressMax = () => {
    helpers.setValue(maxAmount)
  }

  const onFocus = useCallback(() => {
    setLeftFocus(false)

    helpers.setTouched(true)
  }, [])

  const onBlur = useCallback(() => {
    setLeftFocus(true)
  }, [])

  const onChangeText = useCallback(async (value: string) => {
    if (value.startsWith('.') || value.startsWith(',')) {
      return
    }
    const formattedValue = value.replace(',', '.')

    helpers.setValue(formattedValue)
  }, [])

  const InputComponent = bottomSheetInput ? BottomSheetTextInput : TextInput

  const showError =
    ((submitCount || leftFocus) && meta.error && !hideError) ||
    (immediatelyShowError && meta.error)

  return (
    <View>
      <View>
        {showError || meta.error ? (
          <View>
            <CustomText size={13} color="error">
              {meta.error}
            </CustomText>
          </View>
        ) : null}
      </View>
      <View style={[styles.input_container, style]}>
        <View style={styles.input_content}>
          {label ? (
            <CustomText
              size={12}
              color="graySecondaryText"
              medium
              heightOff
              style={[styles.label, labelStyle]}>
              {label}
            </CustomText>
          ) : null}

          <InputComponent
            keyboardType="numeric"
            style={[
              styles.input,
              // leftIcon && styles.inputLeftIcon,
              // rightIcon && styles.inputRightIcon,
              textType === 'bold' && styles.boldText,
              textType === 'regular' && styles.regularText,
              inputStyle,
            ]}
            // @ts-ignore
            ref={innerRef}
            onChangeText={onChangeText}
            onFocus={onFocus}
            onBlur={onBlur}
            value={String(field.value || '')}
            placeholderTextColor={
              placeholderTextColor
                ? placeholderTextColor
                : colors.graySecondaryText
            }
            editable={!disabled && editable}
            {...attributes}
          />
        </View>

        {hideButton ? null : (
          <>
            {!hideMaxBtn && (
              <CustomTouchable style={styles.confirm_tex} onPress={onPressMax}>
                <CustomText>Max</CustomText>
              </CustomTouchable>
            )}

            <FormButton
              style={[styles.confirm_btn]}
              text=""
              icon={<R.icons.ArrowTop />}
              disabled={field.value === '0' || field.value === ''}
              disabledWhiteStyle={field.value === '0' || field.value === ''}
            />
          </>
        )}
      </View>
    </View>
  )
}
