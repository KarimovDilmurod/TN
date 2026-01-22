import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: s(20),
    paddingVertical: vs(16),
  },
  searchContainer: {
    paddingHorizontal: s(20),
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: s(12),
    paddingHorizontal: s(12),
    paddingVertical: vs(10),
    gap: s(8),
  },
  searchInput: {
    flex: 1,
    fontSize: s(16),
    paddingVertical: 0,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: vs(40),
    paddingHorizontal: s(40),
  },
  emptyTitle: {
    marginTop: vs(16),
    textAlign: 'center',
  },
  emptySubtitle: {
    marginTop: vs(8),
    textAlign: 'center',
  },
  tryAgain: {
    marginTop: vs(8),
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: s(14),
    paddingTop: vs(20),
    paddingBottom: vs(20),
  },
  productItem: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: s(8),
    padding: s(10),
    margin: s(6),
    borderWidth: 2,
    borderColor: 'transparent',
    maxWidth: '46.5%',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    marginBottom: s(8),
  },
  productImage: {
    width: '100%',
    height: s(160),
    borderRadius: s(8),
  },
  saleBadge: {
    position: 'absolute',
    top: s(-5),
    right: s(-5),
    backgroundColor: '#f4ce14',
    paddingHorizontal: s(8),
    paddingVertical: s(4),
    borderRadius: s(4),
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    marginBottom: s(4),
  },
  priceContainer: {
    marginTop: s(4),
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    marginBottom: s(2),
  },
}))
