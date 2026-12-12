import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = 'http://localhost:3001/services'

export const pobierzUslugi = createAsyncThunk(
    'services/pobierz',
    async () => {
        const response = await fetch(API_URL)
        return await response.json()
    }
)

export const dodajUsluge = createAsyncThunk(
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

export const usunUsluge = createAsyncThunk(
    'services/usun',
    async (id) => {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })

        return id
    }
)

const servicesSlice = createSlice({
    name: 'services',
    initialState: {
        lista: [],
        loading: false
    },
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