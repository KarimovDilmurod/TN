import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useColors } from 'hooks/useColors'
import React from 'react'
import { View } from 'react-native'
import { s, vs } from 'react-native-size-matters/extend'
import R from 'res'
import CompareScreen from 'screens/Compare/CompareScreen'
import HomeScreen from 'screens/Home'
import ProfileScreen from 'screens/Profile'
import SearchScreen from 'screens/Search/SearchScreen'

const Tab = createBottomTabNavigator()
type TabBarIconProps = {
  color: string
  size: number
}

const TabNavigator = () => {
  const colors = useColors()

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#111827',
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: vs(80),
          paddingBottom: vs(10),
          paddingTop: vs(10),
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#9299A5',
        tabBarLabelStyle: {
          fontSize: s(12),
          fontWeight: '500',
        },
      }}>
      {/* Каталог Tab */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Каталог',
          tabBarIcon: ({ color, size }: TabBarIconProps) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <R.icons.GridIcon color={color} size={size || s(24)} />
            </View>
          ),
        }}
      />

      {/* Поиск Tab */}
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Поиск',
          tabBarIcon: ({ color, size }: TabBarIconProps) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <R.icons.ScanerIcon color={color} size={size || s(24)} />
            </View>
          ),
        }}
      />

      {/* Сравнение Tab */}
      <Tab.Screen
        name="Compare"
        component={CompareScreen}
        options={{
          tabBarLabel: 'Сравнение',
          tabBarIcon: ({ color, size }: TabBarIconProps) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <R.icons.DoubleArrowIcon color={color} size={size || s(24)} />
            </View>
          ),
        }}
      />

      {/* Профиль Tab */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Профиль',
          tabBarIcon: ({ color, size }: TabBarIconProps) => (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <R.icons.AvatarIcon color={color} size={size || s(24)} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  )
}

export default TabNavigator
