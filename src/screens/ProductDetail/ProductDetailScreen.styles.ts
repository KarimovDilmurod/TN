import { Dimensions } from 'react-native'
import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

const { height: screenHeight } = Dimensions.get('window')

export default createStyles(colors => ({
  container: {
    flex: 1,
  },
  loadingState: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  scrollContainer: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: screenHeight * 0.5,
    backgroundColor: '#fff',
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
  indicatorActive: {
    backgroundColor: '#FBBF24',
  },
  indicatorInactive: {
    backgroundColor: '#C0C0C0',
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
  variantGroupContainer: {
    marginBottom: vs(14),
  },
  variantGroupTitle: {
    marginBottom: vs(8),
    textTransform: 'capitalize',
  },
  variantList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: s(8),
  },
  variantItem: {
    paddingHorizontal: s(12),
    paddingVertical: vs(8),
    borderRadius: s(12),
    borderWidth: 1,
    borderColor: '#d5d5d5',
    backgroundColor: '#fff',
  },
  variantItemSelected: {
    borderColor: '#45474b',
    backgroundColor: '#45474b',
  },
  description: {
    lineHeight: s(22),
  },
  characteristicRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: vs(8),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    columnGap: s(12),
  },
  characteristicLabel: {
    flex: 1,
    flexShrink: 1,
    paddingRight: s(8),
  },
  characteristicValue: {
    flex: 1,
    flexShrink: 1,
    textAlign: 'right',
  },
  bottomContainer: {
    padding: s(16),
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginBottom: vs(14),
  },
  addToCartButton: {
    paddingVertical: vs(16),
    borderRadius: s(12),
    alignItems: 'center',
  },
  supportButton: {
    backgroundColor: '#45474b',
  },
}))
