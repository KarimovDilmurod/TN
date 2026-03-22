import { s } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  scrollContent: {
    paddingBottom: s(20),
  },
  productsLoading: {
    marginTop: s(40),
  },
  loadingMoreIndicator: {
    marginTop: s(12),
    marginBottom: s(20),
  },
}))
