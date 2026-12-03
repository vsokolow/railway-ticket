import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Выбранные города формы поиска. Сам список станций здесь не хранится —
// он в кэше React Query, в Redux только выбор пользователя (как 27.11).
interface SearchCitiesState {
  from: string
  to: string
}

const initialState: SearchCitiesState = {
  from: '',
  to: '',
}

const searchCitiesSlice = createSlice({
  name: 'searchCities',
  initialState,
  reducers: {
    setFrom(state, action: PayloadAction<string>) {
      state.from = action.payload
    },
    setTo(state, action: PayloadAction<string>) {
      state.to = action.payload
    },
  },
})

export const { setFrom, setTo } = searchCitiesSlice.actions
export default searchCitiesSlice.reducer
