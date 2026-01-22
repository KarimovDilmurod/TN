import { s, vs } from 'react-native-size-matters/extend'
import { createStyles } from 'utils/createStyles'

export default createStyles(() => ({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: s(20),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: s(8),
  },
  placeholder: {
    width: s(40), // To balance the header
  },
  clearButton: {
    padding: s(8),
  },
  imagesContainer: {
    flexDirection: 'row',
    paddingHorizontal: s(20),
    paddingTop: vs(20),
    gap: s(16),
  },
  productImageWrapper: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: s(12),
    padding: s(12),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: s(150),
    marginBottom: s(12),
  },
  productName: {
    textAlign: 'center',
    marginBottom: s(8),
  },
  overallComparisonContainer: {
    paddingHorizontal: s(20),
    paddingTop: vs(24),
  },
  sectionTitle: {
    marginBottom: vs(20),
    textAlign: 'center',
  },
  singleProgressContainer: {
    backgroundColor: '#fff',
    borderRadius: s(16),
    padding: s(20),
    marginTop: vs(16),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  productInfo: {
    alignItems: 'center',
    flex: 1,
    gap: vs(4),
  },
  singleProgressBarBackground: {
    height: s(12),
    backgroundColor: '#f0f0f0',
    borderRadius: s(6),
    overflow: 'hidden',
    marginVertical: vs(16),
    flexDirection: 'row',
    position: 'relative',
  },
  singleProgressFill1: {
    height: '100%',
    backgroundColor: '#42E367',
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: s(6),
  },
  singleProgressFill2: {
    height: '100%',
    backgroundColor: '#E34245',
    borderRadius: s(6),
    position: 'absolute',
    right: 0,
    top: 0,
  },
  overallPercentageLabel: {
    minWidth: s(60),
    textAlign: 'center',
  },
  overallProgressBarWrapper: {
    flex: 1,
    position: 'relative',
  },
  overallProgressBar: {
    height: s(30),
    backgroundColor: '#000',
    borderRadius: s(15),
    borderWidth: 2,
    borderColor: '#2196F3',
    overflow: 'hidden',
    position: 'relative',
  },
  overallProgressSegment: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: s(15),
  },
  overallProgressSegment1: {
    backgroundColor: '#4CAF50',
  },
  overallProgressSegment2: {
    backgroundColor: '#FF5722',
  },
  overallProgressSegmentEmpty: {
    backgroundColor: 'transparent',
  },
  overallScoresContainer: {
    position: 'absolute',
    top: s(35),
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  overallScoreText: {
    backgroundColor: '#2196F3',
    paddingHorizontal: s(8),
    paddingVertical: s(4),
    borderRadius: s(6),
    fontSize: s(12),
  },
  detailsContainer: {
    paddingHorizontal: s(20),
    paddingTop: vs(24),
  },
  characteristicsCard: {
    backgroundColor: '#fff',
    borderRadius: s(16),
    padding: s(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  characteristicsGrid: {
    gap: vs(16),
  },
  characteristicItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: vs(12),
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  legendContainer: {
    paddingHorizontal: s(20),
    paddingVertical: vs(24),
    flexDirection: 'row',
    justifyContent: 'center',
    gap: s(24),
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(8),
  },
  legendColor: {
    width: s(20),
    height: s(20),
    borderRadius: s(4),
  },
  legendColorGreen: {
    backgroundColor: '#4CAF50',
  },
  legendColorRed: {
    backgroundColor: '#FF5722',
  },
  productInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: s(16),
  },
}))
