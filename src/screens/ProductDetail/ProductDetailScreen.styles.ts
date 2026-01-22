import { Dimensions } from 'react-native'
import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

const { height: screenHeight } = Dimensions.get('window')

export default createStyles(() => ({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: screenHeight * 0.6,
    backgroundColor: '#f5f5f5',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  backButtonContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  backButton: {
    marginLeft: s(16),
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: s(30),
    padding: s(8),
    alignSelf: 'flex-start',
  },
  saleBadge: {
    position: 'absolute',
    top: s(60),
    right: s(16),
    backgroundColor: '#f4ce14',
    paddingHorizontal: s(12),
    paddingVertical: s(6),
    borderRadius: s(6),
    zIndex: 10,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: s(20),
    flexDirection: 'row',
    alignSelf: 'center',
    gap: s(8),
  },
  indicator: {
    width: s(8),
    height: s(8),
    borderRadius: s(4),
  },
  infoContainer: {
    padding: s(20),
  },
  title: {
    marginBottom: vs(16),
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(24),
    gap: s(12),
  },
  oldPrice: {
    textDecorationLine: 'line-through',
  },
  section: {
    marginBottom: vs(24),
  },
  sectionTitle: {
    marginBottom: vs(12),
  },
  description: {
    lineHeight: s(22),
  },
  characteristicRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: vs(8),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  bottomContainer: {
    padding: s(16),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  addToCartButton: {
    paddingVertical: vs(16),
    borderRadius: s(12),
    alignItems: 'center',
  },
}))
