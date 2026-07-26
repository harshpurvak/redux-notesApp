import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  notes: [],
}

export const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: {
      reducer: (state, action) => {
        state.notes.unshift(action.payload)
      },
      prepare: ({ title, category, content }) => ({
        payload: {
          id: nanoid(),
          title,
          category,
          content,
          createdAt: new Date().toISOString(),
        },
      }),
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((note) => note.id !== action.payload)
    },
    updateNote: (state, action) => {
      const note = state.notes.find((item) => item.id === action.payload.id)

      if (note) {
        note.title = action.payload.title
        note.category = action.payload.category
        note.content = action.payload.content
        note.updatedAt = new Date().toISOString()
      }
    },
  },
})

export const { addNote, deleteNote, updateNote } = notesSlice.actions

export default notesSlice.reducer
