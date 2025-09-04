import { configureStore } from '@reduxjs/toolkit'
import allReducers from './reducers/index'

const userInfoFromStorage = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null

let initialState = {
    userLoginReducer: { userInfo: userInfoFromStorage }
}

const store = configureStore({
    reducer: allReducers,
    preloadedState: initialState,
    devTools: process.env.NODE_ENV !== 'production'
})

export default store