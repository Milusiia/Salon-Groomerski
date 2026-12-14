import { configureStore } from '@reduxjs/toolkit'
import servicesReducer from './servicesSlice.js'
import clientsReducer from './clientsSlice.js'

export const store = configureStore({
    reducer: {
        services: servicesReducer,
        clients: clientsReducer
    }
})