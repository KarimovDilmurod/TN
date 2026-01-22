import { createStyles } from 'utils/createStyles'

export default createStyles(colors => ({
  button: {
    marginVertical: '16@vs',
  },

  iconStyle: {
    backgroundColor: colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '100@s',
    width: '56@s',
    height: '56@s',
  },
}))
