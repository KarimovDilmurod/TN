# Tanla Loyihasini Sozlash

Loyihangiz muvaffaqiyatli "Tanla" nomiga o'zgartirildi! Endi quyidagi qadamlarni bajaring:

## 1️⃣ Node Modules ni Qayta O'rnatish

```bash
# Node modules ni tozalash
rm -rf node_modules

# Yarn cache ni tozalash
yarn cache clean

# Qayta o'rnatish
yarn install
```

## 2️⃣ Android Uchun

```bash
# Android build cache ni tozalash
cd android
./gradlew clean
cd ..

# Yoki to'liq tozalash
cd android
rm -rf .gradle build app/build
cd ..

# Ishga tushirish
yarn android-dev-debug
# yoki
yarn android-prod-release
```

## 3️⃣ iOS Uchun

```bash
# Pods ni tozalash va qayta o'rnatish
cd ios
rm -rf Pods Podfile.lock build
pod deintegrate
pod install
cd ..

# Ishga tushirish
yarn ios-dev-debug
# yoki
yarn ios-prod-release
```

## 4️⃣ Metro Bundler ni Tozalash

```bash
# Metro cache ni tozalash
yarn start --reset-cache
```

## 🔧 Xcode Sozlamalari (iOS uchun) - IXTIYORIY

⚠️ **Diqqat:** iOS target nomlarini o'zgartirish ixtiyoriy. Agar faqat Android uchun ishlatmoqchi bo'lsangiz, bu qismni o'tkazib yuborishingiz mumkin.

Agar iOS target nomlarini ham "Tanla" ga o'zgartirmoqchi bo'lsangiz:

1. Xcode da loyihani oching: `ios/mobile.xcworkspace`
2. Target nomlarini o'zgartiring:
   - "Mobile" → "Tanla"
   - "Mobile Prod" → "Tanla Prod"
3. Scheme nomlarini o'zgartiring:
   - "Mobile Dev Debug" → "Tanla Dev Debug"
   - "Mobile Dev Release" → "Tanla Dev Release"
   - "Mobile Staging Debug" → "Tanla Staging Debug"
   - "Mobile Staging Release" → "Tanla Staging Release"
   - "Mobile Prod Debug" → "Tanla Prod Debug"
   - "Mobile Prod Release" → "Tanla Prod Release"
4. Bundle Identifier larni yangilang:
   - Dev: `dev.tanla`
   - Staging: `staging.tanla`
   - Prod: `com.tanla.app`
5. Scheme nomlarini o'zgartirganingizdan keyin, `package.json` va `ios/Podfile` fayllarida ham target nomlarini yangilang

## 📱 O'zgarishlar

### Deep Links:
- Eski: `csb://`
- Yangi: `tanla://`

### Web URLs:
- Eski: `https://app.dev.csb-da.com/`
- Yangi: `https://app.tanla.uz/`

### API Base URL:
- Eski: `https://dev.csb-da.com/api/`
- Yangi: `https://api.tanla.uz/api/`

### Package Names:

**Android:**
- Eski: `com.mobile`
- Yangi: `com.tanla`

**iOS:**
- Target: "Mobile" → "Tanla"

## ⚠️ Muhim Eslatmalar:

1. `.env` faylda sizning server URL laringiz mavjud. Agar boshqa URL kerak bo'lsa, uni tahrirlang.
2. Android keystore `csbrelease.keystore` fayli hali eski nomda. Kerak bo'lsa, yangi keystore yarating.
3. iOS dagi xcode konfiguratsiyalarini to'liq o'zgartirish uchun Xcode da qo'lda o'zgartirish kerak.

## 🎉 Tayyor!

Endi loyihangiz to'liq "Tanla" nomida ishlaydi!

