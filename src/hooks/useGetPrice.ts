import { useAppSelector } from 'hooks/redux'
import { getExchangeSelector } from 'state/exchange/selector'
import { getUserSelector } from 'state/user/selectors.ts'

const marketFee = [
  {
    tickerName: 'USDT/USD',
    fees: [
      [0, 0.2],
      [50000, 0.16],
      [100000, 0.12],
      [250000, 0.08],
      [500000, 0.04],
      [1000000, 0.02],
      [10000000, 0.01],
      [100000000, 0.001],
    ],
  },
  {
    tickerName: 'ETH/BTC',
    fees: [
      [0, 0.4],
      [10000, 0.35],
      [50000, 0.24],
      [100000, 0.22],
      [250000, 0.2],
      [500000, 0.18],
      [1000000, 0.16],
      [2500000, 0.14],
      [5000000, 0.12],
      [10000000, 0.1],
    ],
  },
]

const useGetPrice = () => {
  const { pairPricesData } = useAppSelector(getExchangeSelector)
  const { user } = useAppSelector(getUserSelector)

  const serviceFee =
    user?.platformFee !== undefined ? user.platformFee / 100 : 0.01

  const getPrice = ({
    from,
    to,
    type,
    value,
  }: {
    from: string
    to: string
    value: number
    type: 'SELL' | 'BUY'
  }) => {
    const pair = pairPricesData?.pairPrices.find(
      item =>
        item.tickerName === from + '/' + to ||
        item.tickerName === to + '/' + from,
    )
    const field = type === 'SELL' ? 'bidPrice' : 'askPrice'

    if (!pair) {
      return {
        amount: 0,
        amountWithFees: 0,
        price: 0,
        serviceFee: 0,
        serviceFeeCoin: 0,
        marketFee: 0,
        marketFeeCoin: 0,
      }
    }

    let price
    let marketFeePercent

    if (to === 'USD') {
      marketFeePercent = marketFee[0].fees.reduce((acc, [amount, percent]) => {
        return value >= amount ? percent : acc
      }, 0)
    } else {
      marketFeePercent = marketFee[1].fees.reduce((acc, [amount, percent]) => {
        return value >= amount ? percent : acc
      }, 0)
    }

    if (pair.tickerName === from + '/' + to) {
      price = parseFloat(pair[field])
    } else {
      price = 1 / parseFloat(pair[field])
    }

    const amount = value * price
    const serviceFeeCoin = value * serviceFee
    const serviceFeeAmount = serviceFeeCoin * price
    const marketFeeCoin = value * (marketFeePercent / 100)
    const marketFeeAmount = marketFeeCoin * price

    return {
      amount: parseFloat(amount.toFixed(8)),
      amountWithFees: parseFloat(
        (amount - serviceFeeAmount - marketFeeAmount).toFixed(8),
      ),
      price: price,
      serviceFee: parseFloat(serviceFeeAmount.toFixed(8)),
      serviceFeeCoin: Number(serviceFeeCoin.toFixed(8)).toLocaleString(
        'en-US',
        {
          minimumFractionDigits: 8,
          maximumFractionDigits: 8,
        },
      ),
      marketFee: parseFloat(marketFeeAmount.toFixed(8)),
      marketFeeCoin: Number(marketFeeCoin.toFixed(8)).toLocaleString('en-US', {
        minimumFractionDigits: 8,
        maximumFractionDigits: 8,
      }),
    }
  }

  return { getPrice }
}

export default useGetPrice
