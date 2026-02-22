import { s } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  dataSection: {
    paddingHorizontal: s(14),
  },
  sectionTitle: {
    marginBottom: s(16),
  },
  dataList: {
    paddingBottom: s(20),
  },
  dataItem: {
    flex: 1,
    maxWidth: '50%',
    backgroundColor: '#fff',
    borderRadius: s(8),
    padding: s(10),
    margin: s(6),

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
  dataItemImage: {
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
  dataItemTitle: {
    marginBottom: s(4),
  },
  oldPrice: {
    textDecorationLine: 'line-through',
    marginBottom: s(2),
  },
}))
