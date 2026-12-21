import { configureStore } from '@reduxjs/toolkit'
import servicesReducer from './servicesSlice'
import clientsReducer from './clientsSlice'

export const store = configureStore({
    reducer: {
        services: servicesReducer,
        clients: clientsReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch