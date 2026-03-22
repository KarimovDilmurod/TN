import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import BottomSheet from 'components/common/BottomSheet'
import CustomText from 'components/common/CustomText'
import { useStyles } from 'hooks/useStyles'
import React, { RefObject } from 'react'
import { ActivityIndicator, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { s } from 'react-native-size-matters/extend'
import { ProductCategory } from 'state/product/types'

import stylesConfig from './CategoryFilterSheet.styles'

interface CategoryFilterSheetProps {
  innerRef: RefObject<BottomSheetModalMethods>
  categories: ProductCategory[]
  categoriesLoading: boolean
  selectedCategoryId: number | null
  onSelectCategory: (categoryId: number | null) => void
}

const CategoryFilterSheet = ({
  innerRef,
  categories,
  categoriesLoading,
  selectedCategoryId,
  onSelectCategory,
}: CategoryFilterSheetProps) => {
  const styles = useStyles(stylesConfig)
  const insets = useSafeAreaInsets()

  return (
    <BottomSheet
      ref={innerRef}
      snapPoints={['90%']}
      index={0}
      enablePanDownToClose
      enableDynamicSizing={false}>
      <View
        style={[
          styles.categorySheetContent,
          { paddingBottom: Math.max(insets.bottom, s(12)) },
        ]}>
        <CustomText
          size={17}
          bold
          color="primaryText"
          style={styles.sheetTitle}>
          Категории
        </CustomText>

        <TouchableOpacity
          style={[
            styles.categoryItem,
            selectedCategoryId === null && styles.categoryItemActive,
          ]}
          onPress={() => onSelectCategory(null)}>
          <CustomText
            size={14}
            color={selectedCategoryId === null ? 'white' : 'primaryText'}
            bold={selectedCategoryId === null}>
            Все категории
          </CustomText>
        </TouchableOpacity>

        {categoriesLoading ? (
          <ActivityIndicator size="small" style={styles.categoryLoading} />
        ) : (
          <BottomSheetFlatList
            data={categories}
            style={styles.categoryList}
            numColumns={2}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.categoryListContent,
              { paddingBottom: s(40) + insets.bottom },
            ]}
            columnWrapperStyle={styles.categoryRow}
            renderItem={({ item }) => {
              const isActive = selectedCategoryId === item.id

              return (
                <TouchableOpacity
                  style={[
                    styles.categoryItem,
                    styles.categoryItemGrid,
                    isActive && styles.categoryItemActive,
                  ]}
                  onPress={() => onSelectCategory(item.id)}>
                  <CustomText
                    size={13}
                    color={isActive ? 'white' : 'primaryText'}
                    bold={isActive}
                    numberOfLines={2}
                    style={styles.categoryItemText}>
                    {item.name}
                  </CustomText>
                </TouchableOpacity>
              )
            }}
          />
        )}
      </View>
    </BottomSheet>
  )
}

export default CategoryFilterSheet
