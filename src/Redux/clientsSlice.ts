import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = 'http://localhost:3001/clients'

export const getClients = createAsyncThunk(
    'clients/get',
    async () => {
        const response = await fetch(API_URL)
        return await response.json()
    }
)

export const addClient = createAsyncThunk(
    'clients/add',
    async (newClient) => {
        const resposne = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newClient)
        })
        return await resposne.json()
    }
)

export const deleteClient = createAsyncThunk(
    'clients/delete',
    async (deleteClient) => {
        await fetch(`${API_URL}/${deleteClient}`, {
            method: 'DELETE'
        })
        return deleteClient
    }
)

const clientSlice = createSlice({
    name: 'clients',
    initialState: {
        list: [],
        loading: false
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getClients.pending, (state) => {
                state.loading = true
            })
            .addCase(getClients.fulfilled, (state, action) => {
                state.list = action.payload
                state.loading = false
            })
            .addCase(addClient.fulfilled, (state, action) => {
                state.list.push(action.payload)
            })
            .addCase(deleteClient.fulfilled, (state, action) => {
                state.list = state.list.filter(
                    client => client.id !== action.payload
                )
            })
    }
})

export default clientSlice.reducer