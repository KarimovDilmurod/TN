import {
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet'
import { useField } from 'formik'
import { useStyles } from 'hooks/useStyles'
import React, { ReactElement, ReactNode, useRef, useState } from 'react'
import { Keyboard, Text, TouchableOpacity, View } from 'react-native'
import R from 'res'

import BottomSheet from '../BottomSheet'
import { Space } from '../Space'
import stylesConfig from './Select.styles'

interface IData {
  value: string | number
  key: string | number
}

interface IProps {
  name: string
  data?: IData[]
  inputValue?: string
  inputPlaceholder?: string
  inputShow?: boolean
  label?: string
  additionalLabel?: string
  renderItem?: ({ item, index }: { item: IData; index: number }) => ReactElement
  placeholder?: string
  validate?: (value: string) => string | undefined
  style?: Object
  snapPoints?: string[]
  buttonText?: string
  button?: ReactNode
  emptyLabel?: boolean
  onChange?: (value: string | number) => void
  placeholderStyle?: object
}

const SelectWithInput = ({
  label,
  placeholderStyle,
  inputValue,
  inputPlaceholder,
  inputShow = false,
  additionalLabel,
  data = [],
  placeholder,
  name,
  renderItem,
  validate,
  style,
  snapPoints = ['55%'],
  button,
  buttonText = 'Save',
  onChange,
}: IProps) => {
  const styles = useStyles(stylesConfig)
  const bottomSheetRef = useRef<BottomSheetModal>(null)
  const [field, meta, helpers] = useField({ name, validate })

  const activeItem = data.find(
    item => item?.key?.toString() === field.value?.toString(),
  )

  const activeInput =
    field.value && inputShow
      ? {
          key: field.value,
          value: `${field.value} ${inputValue}`,
        }
      : null

  const [chosenItem, setChosenItem] = useState<IData | null>({
    key: field.value,
    value: '',
  })

  const [modalActive, setModalActive] = useState(false)
  const [input, setInput] = useState(!activeItem ? field.value : '')

  const onOpenModal = () => {
    Keyboard.dismiss()
    bottomSheetRef.current?.present()
    setModalActive(true)
  }

  const onChoose = (item: IData) => () => {
    setInput('')
    if (chosenItem?.key === item.key) {
      return
    }

    setChosenItem(item)
  }

  const onSubmit = () => {
    if (chosenItem) {
      helpers.setValue(chosenItem.key)
      onChange?.(chosenItem.key)
    } else {
      helpers.setValue(input)
      onChange?.(input)
    }
    bottomSheetRef.current?.close()
    setModalActive(false)
  }

  const onCloseModal = () => {
    setModalActive(false)
  }

  return (
    <View style={[!button && styles.container, style]}>
      <TouchableOpacity onPress={onOpenModal} style={!button && styles.input}>
        {button ? (
          button
        ) : (
          <>
            <Text
              style={[
                styles.ples,
                {
                  color:
                    activeItem?.value || activeInput?.value
                      ? '#000000FF'
                      : '#a4a4a4',
                },
                placeholderStyle,
              ]}>
              {activeItem?.value || activeInput?.value || placeholder || ''}
            </Text>

            {modalActive ? (
              <R.icons.CarrotIcon direction="top" size={24} />
            ) : (
              <R.icons.CarrotIcon direction="bottom" size={24} />
            )}
          </>
        )}
      </TouchableOpacity>

      {meta.error ? <Text style={styles.errorText}>{meta.error}</Text> : null}

      <BottomSheet
        ref={bottomSheetRef}
        style={styles.modal}
        onDismiss={onCloseModal}
        snapPoints={snapPoints}
        index={1}>
        <View style={styles.modalContent}>
          <View style={styles.itemsContainer}>
            <Text style={{ fontSize: 22 }}>
              {label || additionalLabel || ''}
            </Text>

            {inputShow && inputValue && (
              <View>
                <View style={styles.modalInputContent}>
                  <BottomSheetTextInput
                    style={styles.modalInput}
                    placeholder={inputPlaceholder}
                    keyboardType="numeric"
                    onChangeText={e => {
                      setChosenItem(null)
                      setInput(e)
                    }}
                    value={input.toString()}
                  />
                  <View style={styles.inputValue}>
                    <Text>{inputValue}</Text>
                  </View>
                </View>
              </View>
            )}

            <BottomSheetFlatList
              data={data}
              style={styles.items}
              showsVerticalScrollIndicator={false}
              keyExtractor={item =>
                item.key?.toString() + item.value?.toString()
              }
              renderItem={
                renderItem
                  ? renderItem
                  : ({ item, index }) => (
                      <TouchableOpacity
                        style={styles.item}
                        onPress={onChoose(item)}
                        key={index}>
                        <Text>{item.value}</Text>

                        {chosenItem?.key?.toString() ===
                        item?.key?.toString() ? (
                          <R.icons.ActiveCheckBoxIcon />
                        ) : (
                          <R.icons.CheckBoxIcon />
                        )}
                      </TouchableOpacity>
                    )
              }
            />
          </View>

          <TouchableOpacity style={styles.btn} onPress={onSubmit}>
            <Text style={styles.btnText}>{buttonText}</Text>
          </TouchableOpacity>
          <Space height={20} />
        </View>
      </BottomSheet>
    </View>
  )
}

export default SelectWithInput
