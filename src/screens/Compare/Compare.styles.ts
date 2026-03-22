import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  container: {
    // flex: 1,
    marginBottom: vs(100),
  },
  header: {
    paddingHorizontal: s(20),
    paddingVertical: vs(16),
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  notificationButton: {
    padding: s(8),
  },
  subtitle: {
    marginTop: vs(4),
  },
  selectedIndicator: {
    backgroundColor: '#45474b',
    paddingHorizontal: s(20),
    paddingVertical: vs(6),
    alignItems: 'center',
  },
  listContainer: {
    paddingHorizontal: s(14),
    paddingTop: vs(20),
    paddingBottom: vs(20),
    marginBottom: vs(40),
  },
  productsLoading: {
    marginTop: vs(40),
  },
  loadingMoreIndicator: {
    marginTop: vs(8),
    marginBottom: vs(16),
  },
  productItem: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: s(8),
    padding: s(10),
    margin: s(6),
    borderWidth: 2,
    borderColor: 'transparent',
    height: s(250),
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
  productItemSelected: {
    borderColor: '#45474b',
    backgroundColor: '#f9f9f9',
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
  selectedBadge: {
    position: 'absolute',
    top: s(-25),
    left: s(-25),
    backgroundColor: '#42E367',
    borderRadius: s(30),
    // padding: s(6),
  },
  productTitle: {
    marginBottom: s(4),
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    marginBottom: s(2),
  },
  searchContainer: {
    paddingHorizontal: s(20),
    marginBottom: vs(5),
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
  },
}))
