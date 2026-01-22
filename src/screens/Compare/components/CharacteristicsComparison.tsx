import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React, { useMemo } from 'react'
import { View } from 'react-native'
import Animated from 'react-native-reanimated'
import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

interface ProductCharacteristics {
  battery: number
  camera: number
  ram: number
  storage: number
  screen: number
  weight: number
}

interface CharacteristicsComparisonProps {
  char1: ProductCharacteristics
  char2: ProductCharacteristics
  fadeScaleStyle: any
}

interface CharacteristicConfig {
  key: keyof ProductCharacteristics
  label: string
  unit: string
  isLowerBetter?: boolean
}

const CHARACTERISTICS: CharacteristicConfig[] = [
  { key: 'battery', label: 'Батарея', unit: 'mAh' },
  { key: 'camera', label: 'Камера', unit: 'MP' },
  { key: 'ram', label: 'Память', unit: 'GB' },
  { key: 'storage', label: 'Хранилище', unit: 'GB' },
  { key: 'screen', label: 'Экран', unit: '"' },
  { key: 'weight', label: 'Вес', unit: 'г', isLowerBetter: true },
]

const getComparisonColor = (
  value1: number,
  value2: number,
  isLowerBetter: boolean = false,
): 'green' | 'red' => {
  if (value1 === value2) {
    return 'green'
  }
  const isBetter = isLowerBetter ? value1 < value2 : value1 > value2
  return isBetter ? 'green' : 'red'
}

const CharacteristicRow = React.memo<{
  label: string
  value1: number
  value2: number
  unit: string
  isLowerBetter?: boolean
  isLast?: boolean
  styles: any
}>(({ label, value1, value2, unit, isLowerBetter, isLast, styles }) => (
  <View style={[styles.chartContent, isLast && styles.chartContentLast]}>
    <CustomText size={12} semiBold color="graySecondaryText">
      {label}
    </CustomText>

    <View style={styles.characteristicItem}>
      <CustomText
        size={13}
        semiBold
        color={getComparisonColor(value1, value2, isLowerBetter)}>
        {value1} {unit}
      </CustomText>

      <CustomText
        size={13}
        semiBold
        color={getComparisonColor(value2, value1, isLowerBetter)}>
        {value2} {unit}
      </CustomText>
    </View>
  </View>
))

CharacteristicRow.displayName = 'CharacteristicRow'

const CharacteristicsComparison = ({
  char1,
  char2,
  fadeScaleStyle,
}: CharacteristicsComparisonProps) => {
  const styles = useStyles(stylesConfig)

  const characteristicRows = useMemo(
    () =>
      CHARACTERISTICS.map(({ key, label, unit, isLowerBetter }, index) => (
        <CharacteristicRow
          key={key}
          label={label}
          value1={char1[key]}
          value2={char2[key]}
          unit={unit}
          isLowerBetter={isLowerBetter}
          isLast={index === CHARACTERISTICS.length - 1}
          styles={styles}
        />
      )),
    [char1, char2, styles],
  )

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
        <View style={styles.characteristicsGrid}>{characteristicRows}</View>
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
