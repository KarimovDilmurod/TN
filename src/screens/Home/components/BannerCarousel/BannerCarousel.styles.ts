import { s } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  bannerSection: {
    height: s(220),
    marginBottom: s(20),
  },
  bannerContainer: {
    width: s(350),
    height: s(180),
    marginHorizontal: s(10),
    borderRadius: s(12),
    overflow: 'hidden',
    position: 'relative',
    alignSelf: 'center',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: s(16),
  },
  bannerTitle: {
    marginBottom: s(4),
  },
  bannerSubtitle: {
    opacity: 0.9,
  },
  bannerIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: s(10),
  },
  indicator: {
    width: s(8),
    height: s(8),
    borderRadius: s(4),
    marginHorizontal: s(4),
  },
}))
