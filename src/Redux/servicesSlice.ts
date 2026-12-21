import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

interface Usluga {
    id: number
    name: string
    price: number
    durationMin: number
    category: string
}

interface ServicesState {
    lista: Usluga[]
    loading: boolean
}

const API_URL = 'http://localhost:3001/services'

export const pobierzUslugi = createAsyncThunk<Usluga[]>(
    'services/pobierz',
    async () => {
        const response = await fetch(API_URL)
        return await response.json()
    }
)

export const dodajUsluge = createAsyncThunk<Usluga, Omit<Usluga, 'id'>>(
    'services/dodaj',
    async (nowaUsluga) => {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nowaUsluga)
        })

        return await response.json()
    }
)

export const usunUsluge = createAsyncThunk<number, number>(
    'services/usun',
    async (id) => {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })

        return id
    }
)

const initialState: ServicesState = {
    lista: [],
    loading: false
}

const servicesSlice = createSlice({
    name: 'services',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(pobierzUslugi.pending, (state) => {
                state.loading = true
            })
            .addCase(pobierzUslugi.fulfilled, (state, action) => {
                state.lista = action.payload
                state.loading = false
            })
            .addCase(dodajUsluge.fulfilled, (state, action) => {
                state.lista.push(action.payload)
            })
            .addCase(usunUsluge.fulfilled, (state, action) => {
                state.lista = state.lista.filter(
                    usluga => usluga.id !== action.payload
                )
            })
    }
})

export default servicesSlice.reducer