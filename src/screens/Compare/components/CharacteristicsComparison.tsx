import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React, { useMemo } from 'react'
import { View } from 'react-native'
import Animated from 'react-native-reanimated'
import { s, vs } from 'react-native-size-matters/extend'
import type { ProductCharacteristic } from 'state/product/types'
import { createStyles } from 'utils/createStyles'

interface CharacteristicsComparisonProps {
  chars1: ProductCharacteristic[]
  chars2: ProductCharacteristic[]
  fadeScaleStyle: any
}

const CharacteristicRow = React.memo<{
  label: string
  valueText1: string
  valueText2: string
  value1: number
  value2: number
  isLast?: boolean
  styles: any
}>(({ label, valueText1, valueText2, value1, value2, isLast, styles }) => {
  const color1 =
    value1 > value2 ? 'green' : value1 < value2 ? 'red' : 'primaryText'
  const color2 =
    value2 > value1 ? 'green' : value2 < value1 ? 'red' : 'primaryText'

  return (
    <View style={[styles.chartContent, isLast && styles.chartContentLast]}>
      <CustomText size={12} semiBold color="graySecondaryText">
        {label}
      </CustomText>

      <View style={styles.characteristicItem}>
        <CustomText size={13} semiBold color={color1}>
          {valueText1}
        </CustomText>

        <CustomText size={13} semiBold color={color2}>
          {valueText2}
        </CustomText>
      </View>
    </View>
  )
})

CharacteristicRow.displayName = 'CharacteristicRow'

const CharacteristicsComparison = ({
  chars1,
  chars2,
  fadeScaleStyle,
}: CharacteristicsComparisonProps) => {
  const styles = useStyles(stylesConfig)

  const rows = useMemo(() => {
    const fieldIds = new Set<number>()
    chars1.forEach(c => fieldIds.add(c.field.id))
    chars2.forEach(c => fieldIds.add(c.field.id))

    const map1 = new Map(chars1.map(c => [c.field.id, c]))
    const map2 = new Map(chars2.map(c => [c.field.id, c]))

    const allFieldIds = Array.from(fieldIds)

    return allFieldIds.map((fieldId, index) => {
      const c1 = map1.get(fieldId)
      const c2 = map2.get(fieldId)
      const fieldName = c1?.field.name ?? c2?.field.name ?? ''

      return (
        <CharacteristicRow
          key={fieldId}
          label={fieldName}
          valueText1={c1?.value_text ?? '—'}
          valueText2={c2?.value_text ?? '—'}
          value1={c1?.value ?? 0}
          value2={c2?.value ?? 0}
          isLast={index === allFieldIds.length - 1}
          styles={styles}
        />
      )
    })
  }, [chars1, chars2, styles])

  if (rows.length === 0) {
    return null
  }

  return (
    <View style={styles.detailsContainer}>
      <CustomText
        size={16}
        bold
        color="primaryText"
        style={styles.sectionTitle}>
        Детальные характеристики
      </CustomText>

      <Animated.View style={[styles.characteristicsCard, fadeScaleStyle]}>
        <View style={styles.characteristicsGrid}>{rows}</View>
      </Animated.View>
    </View>
  )
}

const stylesConfig = createStyles(() => ({
  detailsContainer: {
    paddingHorizontal: s(20),
    paddingVertical: vs(24),
  },
  sectionTitle: {
    marginBottom: vs(20),
    textAlign: 'center',
  },
  characteristicsCard: {
    backgroundColor: '#fff',
    borderRadius: s(8),
    padding: s(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 8,
  },
  characteristicsGrid: {
    gap: vs(16),
  },
  characteristicItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: vs(3),
    width: '100%',
  },
  chartContent: {
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  chartContentLast: {
    borderBottomWidth: 0,
  },
}))

export default React.memo(CharacteristicsComparison)
