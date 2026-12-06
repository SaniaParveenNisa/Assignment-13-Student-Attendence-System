import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit'
import { initialStudents } from '../../data/seed'
import { studentApi } from '../../services/api'

const saved = () => {
  try { return JSON.parse(localStorage.getItem('attendly_students')) || initialStudents }
  catch { return initialStudents }
}
export const fetchStudents = createAsyncThunk('students/fetchStudents', async () => {
  const result = await studentApi.fetchStudents()
  return result || saved()
})
const studentsSlice = createSlice({
  name: 'students',
  initialState: { items: saved(), status: 'idle', error: null },
  reducers: {
    addStudent: {
      reducer(state, action) { state.items.unshift(action.payload) },
      prepare(student) { return { payload: { ...student, id: student.id?.trim() || `STU${nanoid(5).toUpperCase()}` } } }
    },
    updateStudent(state, action) {
      const index = state.items.findIndex(s => s.id === action.payload.id)
      if (index !== -1) state.items[index] = action.payload
    },
    deleteStudent(state, action) { state.items = state.items.filter(s => s.id !== action.payload) }
  },
  extraReducers: builder => {
    builder.addCase(fetchStudents.pending, state => { state.status = 'loading'; state.error = null })
      .addCase(fetchStudents.fulfilled, (state, action) => { state.status = 'succeeded'; if (action.payload) state.items = action.payload })
      .addCase(fetchStudents.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
  }
})
export const { addStudent, updateStudent, deleteStudent } = studentsSlice.actions
export default studentsSlice.reducer
