import { Platform } from 'react-native'
import { ms, s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(colors => ({
  content: {
    flex: 1,
    backgroundColor: colors.grayBackground,
    height: vs(64),
    borderRadius: ms(8),
  },
  label: {
    marginBottom: '8@mvs1',
    paddingLeft: '12@s',
    fontSize: '16@s',
    color: 'black',
  },
  leftIcon: {
    position: 'absolute',
    zIndex: 99,
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '30@s',
    height: '100%',
  },
  rightIcon: {
    right: 0,
    position: 'absolute',
    zIndex: 99,
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: '40@s',
    height: '100%',
  },
  input: {
    flex: 1,
    fontWeight: '700',
    fontSize: s(40),
    textAlign: 'center',
    paddingVertical: Platform.OS === 'android' ? 0 : undefined,
  },
  inputLeftIcon: {
    paddingLeft: '40@s',
  },
  activeIcon: {
    zIndex: 100,
  },
  inputError: {
    borderWidth: '1@s',
    borderColor: colors.black,
    backgroundColor: colors.black + '04',
  },
  inputSuccess: {
    borderWidth: '1@s',
    borderColor: colors.black,
    backgroundColor: colors.black + '04',
  },
}))
