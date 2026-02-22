// import { useAppDispatch, useAppSelector } from 'hooks/redux'
import React, { ReactChild, ReactElement, ReactNode, useEffect } from 'react'
import RNBootSplash from 'react-native-bootsplash'
// import { getPairPricesAction } from 'state/exchange/actions'
// import { refreshTokenAction } from 'state/user/actions'
// import { getUserSelector } from 'state/user/selectors.ts'

interface IAppLogic {
  children: ReactNode | ReactChild | ReactElement
}

const AppLogic = (props: IAppLogic) => {
  // const dispatch = useAppDispatch()
  // const { user, accessToken } = useAppSelector(getUserSelector)

  useEffect(() => {
    setTimeout(() => {
      RNBootSplash.hide({ fade: true })
    }, 500)
  }, [])

  // useEffect(() => {
  //   if (user && accessToken) {
  //     dispatch(refreshTokenAction())
  //   }
  // }, [])

  // useEffect(() => {
  //   const intervalId = setInterval(() => {
  //     if (user && accessToken) {
  //       dispatch(getPairPricesAction())
  //     }
  //   }, 15000)

  //   return () => {
  //     clearInterval(intervalId)
  //   }
  // }, [user, accessToken])

  return <>{props.children}</>
}

export default AppLogic
