import AsyncStorage from '@react-native-async-storage/async-storage'
import CustomText from 'components/common/CustomText'
import { useColors } from 'hooks/useColors'
import { useStyles } from 'hooks/useStyles'
import React from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import R from 'res'
import { showToast } from 'utils/toast'

import stylesConfig from './ProfileScreen.styles'

const PROFILE_USERNAME_KEY = 'profile_device_username'

const ProfileScreen = () => {
  const styles = useStyles(stylesConfig)
  const colors = useColors()
  const [loading] = React.useState(false)
  const [username, setUsername] = React.useState('user1000')

  React.useEffect(() => {
    const loadOrCreateUsername = async () => {
      const storedUsername = await AsyncStorage.getItem(PROFILE_USERNAME_KEY)

      if (storedUsername) {
        setUsername(storedUsername)
        return
      }

      const randomNumber = Math.floor(Math.random() * 9000) + 1000
      const generatedUsername = `user${randomNumber}`
      await AsyncStorage.setItem(PROFILE_USERNAME_KEY, generatedUsername)
      setUsername(generatedUsername)
    }

    loadOrCreateUsername().catch(() => {
      const fallbackNumber = Math.floor(Math.random() * 9000) + 1000
      setUsername(`user${fallbackNumber}`)
    })
  }, [])

  const handleSupport = () => {
    showToast('Скоро', 'Служба поддержки')
  }

  const handleLanguage = () => {
    showToast('Скоро', 'Изменение языка')
  }

  const handleNotifications = () => {
    showToast('Скоро', 'Уведомления')
  }

  const handlePrivacy = () => {
    showToast('Скоро', 'Конфиденциальность')
  }

  const handleAbout = () => {
    showToast('Скоро', 'О приложении')
  }

  // const handleLogout = () => {
  //   showToast('Скоро', 'Выход')
  // }

  if (loading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <R.icons.Loading size={24} color={colors.primaryText} />
        </View>
      </SafeAreaView>
    )
  }

  const MenuItem = ({
    icon,
    title,
    subtitle,
    onPress,
    showArrow = true,
  }: {
    icon: React.ReactNode
    title: string
    subtitle?: string
    onPress: () => void
    showArrow?: boolean
  }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.menuIconContainer}>{icon}</View>
      <View style={styles.menuTextContainer}>
        <CustomText size={16} color="primaryText" bold>
          {title}
        </CustomText>
        {subtitle && (
          <CustomText size={13} color="graySecondaryText">
            {subtitle}
          </CustomText>
        )}
      </View>
      {showArrow && (
        <R.icons.ArrowRightIcon color={colors.graySecondaryText} size={20} />
      )}
    </TouchableOpacity>
  )

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <CustomText size={24} bold color="primaryText">
            Профиль
          </CustomText>
        </View>

        <View style={styles.userInfoCard}>
          <View style={styles.avatarContainer}>
            <R.icons.AvatarIcon size={80} color={colors.blue} />
          </View>
          <View style={styles.userInfo}>
            <CustomText size={17} bold color="primaryText">
              {username}
            </CustomText>
            {/* <CustomText
              size={14}
              color="graySecondaryText"
              style={styles.userEmail}>
              miron.muzaffarov@gmail.com
            </CustomText> */}
          </View>
          {/* <View style={styles.balanceCard}>
            <CustomText size={13} color="graySecondaryText">
              Ваши баллы
            </CustomText>
            <CustomText size={24} bold color="primaryText">
              1,250
            </CustomText>
          </View> */}
        </View>

        <View style={styles.menuSection}>
          <CustomText
            size={13}
            color="graySecondaryText"
            style={styles.sectionTitle}>
            НАСТРОЙКИ
          </CustomText>
          <View style={styles.menuCard}>
            <MenuItem
              icon={
                <R.icons.NotificationIcon
                  color={colors.primaryText}
                  size={24}
                />
              }
              title="Уведомления"
              subtitle="Управление уведомлениями"
              onPress={handleNotifications}
            />

            <View style={styles.divider} />

            <MenuItem
              icon={<R.icons.GlobIcon color={colors.primaryText} size={24} />}
              title="Язык"
              subtitle="Русский"
              onPress={handleLanguage}
            />

            <View style={styles.divider} />

            <MenuItem
              icon={
                <R.icons.HeadPhoneIcon color={colors.primaryText} size={24} />
              }
              title="Служба поддержки"
              subtitle="Свяжитесь с нами"
              onPress={handleSupport}
            />
          </View>
        </View>

        {/* Additional Section */}
        <View style={styles.menuSection}>
          <CustomText
            size={13}
            color="graySecondaryText"
            style={styles.sectionTitle}>
            ДОПОЛНИТЕЛЬНО
          </CustomText>

          <View style={styles.menuCard}>
            <MenuItem
              icon={<R.icons.KeyIcon color={colors.primaryText} size={24} />}
              title="Конфиденциальность"
              subtitle="Политика конфиденциальности"
              onPress={handlePrivacy}
            />

            <View style={styles.divider} />

            <MenuItem
              icon={<R.icons.InfoIcon color={colors.primaryText} size={24} />}
              title="О приложении"
              subtitle="Версия 1.0.0"
              onPress={handleAbout}
            />
          </View>
        </View>

        {/* Logout Button */}
        {/* <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}>
          <CustomText size={16} bold color="white">
            Выйти
          </CustomText>
        </TouchableOpacity> */}

        <View style={styles.footer}>
          <CustomText size={12} color="graySecondaryText">
            © 2026 Tanla.
          </CustomText>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen
