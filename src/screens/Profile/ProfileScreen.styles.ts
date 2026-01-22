import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: vs(30),
  },
  header: {
    paddingHorizontal: s(20),
    paddingVertical: vs(16),
  },
  userInfoCard: {
    backgroundColor: '#fff',
    marginHorizontal: s(20),
    borderRadius: s(16),
    padding: s(20),
    marginBottom: vs(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: vs(16),
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: vs(16),
  },
  userEmail: {
    marginTop: vs(4),
  },
  balanceCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: s(12),
    padding: s(16),
    alignItems: 'center',
  },
  menuSection: {
    marginBottom: vs(20),
  },
  sectionTitle: {
    paddingHorizontal: s(20),
    marginBottom: vs(8),
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: '#fff',
    marginHorizontal: s(20),
    borderRadius: s(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: s(16),
  },
  menuIconContainer: {
    width: s(40),
    height: s(40),
    backgroundColor: '#f9f9f9',
    borderRadius: s(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: s(12),
  },
  menuTextContainer: {
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginLeft: s(68),
  },
  logoutButton: {
    backgroundColor: '#45474b',
    marginHorizontal: s(20),
    borderRadius: s(8),
    padding: s(16),
    alignItems: 'center',
    marginBottom: vs(20),
    shadowColor: '#ff4444',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
    elevation: 5,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: vs(10),
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
}))
