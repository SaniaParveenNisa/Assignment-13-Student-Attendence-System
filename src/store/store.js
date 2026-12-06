import { configureStore } from '@reduxjs/toolkit'
import students from '../features/students/studentsSlice'
import attendance from '../features/attendance/attendanceSlice'
import filters from '../features/filters/filtersSlice'
import settings from '../features/settings/settingsSlice'
import { actionLogger } from './actionLogger'

export const store = configureStore({
  reducer: { students, attendance, filters, settings },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(actionLogger)
})
let persistTimer
store.subscribe(() => {
  clearTimeout(persistTimer)
  persistTimer = setTimeout(() => {
    const state = store.getState()
    localStorage.setItem('attendly_students', JSON.stringify(state.students.items))
    localStorage.setItem('attendly_attendance', JSON.stringify(state.attendance.records))
    localStorage.setItem('attendly_settings', JSON.stringify(state.settings))
  }, 100)
})
