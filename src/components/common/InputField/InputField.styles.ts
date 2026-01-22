import { createStyles } from 'utils/createStyles'

export default createStyles((colors, fonts) => ({
  input_container: {
    backgroundColor: colors.grayBackground,
    paddingHorizontal: '16@s',
    height: '64@vs',
    borderRadius: '16@s',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input_content: {
    // alignItems: 'flex-start',
    width: '55%',
    // height: '64@vs',
    paddingTop: '8@vs',
  },
  leftIcon: {
    position: 'absolute',
    zIndex: 99,
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '30@s',
    height: '100%',
  },
  activeIcon: {
    zIndex: 100,
  },
  label: {
    paddingLeft: '2@s',
  },
  input: {
    fontFamily: fonts.GTFEkstraTRIAL.regular,
    fontSize: '16@ms',
    fontWeight: '400',
    // marginTop: '5@vs',
    width: '100%',
    color: colors.primaryText,
    textAlignVertical: 'center',
    includeFontPadding: false,
    lineHeight: undefined,
  },
  inputLeftIcon: {
    paddingLeft: '40@s',
  },
  inputRightIcon: {
    paddingRight: '40@s',
  },
  rightIcon: {
    right: 0,
    position: 'absolute',
    zIndex: 99,
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: '30@s',
    height: '100%',
  },
  boldText: {
    fontWeight: '700',
    fontFamily: fonts.GTFEkstraTRIAL.bold,
  },
  regularText: {
    fontWeight: '400',
    fontFamily: fonts.GTFEkstraTRIAL.regular,
  },
  confirm_btn: {
    width: '48@s',
    height: '48@vs',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8@s',
  },
  confirm_tex: {
    width: '72@s',
    height: '48@vs',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '8@s',
  },
  main: {
    flexDirection: 'column',
  },
  errorText: {
    paddingHorizontal: '5@s',
  },
}))
