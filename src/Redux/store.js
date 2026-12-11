import { configureStore } from '@reduxjs/toolkit'
import servicesReducer from './servicesSlice.js'

export const store = configureStore({
    reducer: {
        services: servicesReducer
    }
})