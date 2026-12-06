import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit'
import { demoAttendance } from '../../data/seed'
import { studentApi } from '../../services/api'

const read = () => {
  try { return JSON.parse(localStorage.getItem('attendly_attendance')) || demoAttendance }
  catch { return demoAttendance }
}
export const saveAttendance = createAsyncThunk('attendance/saveAttendance', async (records) => studentApi.saveAttendance(records))
const attendanceSlice = createSlice({
  name: 'attendance',
  initialState: { records: read(), saveStatus: 'idle', error: null },
  reducers: {
    upsertAttendance: {
      reducer(state, action) {
        const record = action.payload
        const existing = state.records.find(r => r.studentId === record.studentId && r.subject === record.subject && r.date === record.date)
        if (existing) Object.assign(existing, record)
        else state.records.push({ ...record, id: record.id || nanoid() })
      },
      prepare(record) { return { payload: record } }
    },
    upsertManyAttendance(state, action) {
      action.payload.forEach(record => {
        const existing = state.records.find(r => r.studentId === record.studentId && r.subject === record.subject && r.date === record.date)
        if (existing) Object.assign(existing, record)
        else state.records.push({ ...record, id: nanoid() })
      })
    },
    deleteAttendance(state, action) { state.records = state.records.filter(r => r.id !== action.payload) }
  },
  extraReducers: builder => {
    builder.addCase(saveAttendance.pending, state => { state.saveStatus = 'loading'; state.error = null })
      .addCase(saveAttendance.fulfilled, state => { state.saveStatus = 'succeeded' })
      .addCase(saveAttendance.rejected, (state, action) => { state.saveStatus = 'failed'; state.error = action.error.message })
  }
})
export const { upsertAttendance, upsertManyAttendance, deleteAttendance } = attendanceSlice.actions
export default attendanceSlice.reducer
