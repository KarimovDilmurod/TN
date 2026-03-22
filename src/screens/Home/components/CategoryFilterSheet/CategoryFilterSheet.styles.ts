import { s } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  categorySheetContent: {
    flex: 1,
    paddingHorizontal: s(16),
  },
  categoryList: {
    flex: 1,
  },
  sheetTitle: {
    marginBottom: s(12),
  },
  categoryListContent: {
    paddingBottom: s(40),
  },
  categoryRow: {
    justifyContent: 'space-between',
  },
  categoryItem: {
    paddingVertical: s(12),
    paddingHorizontal: s(14),
    borderRadius: s(12),
    marginBottom: s(8),
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  categoryItemGrid: {
    width: '48.5%',
    minHeight: s(56),
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryItemText: {
    textAlign: 'center',
  },
  categoryItemActive: {
    backgroundColor: '#45474b',
  },
  categoryLoading: {
    marginTop: s(16),
  },
}))
