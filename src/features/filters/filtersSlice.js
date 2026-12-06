import { createSlice } from '@reduxjs/toolkit'
const today = new Date().toISOString().slice(0,10)
const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    search: '', department: 'All Departments', semester: 'All Semesters', section: 'All Sections',
    date: today, subject: 'Data Structures', classSemester: '3rd', classSection: 'A',
    reportStudent: 'All Students', reportSubject: 'All Subjects', reportSemester: 'All Semesters',
    startDate: '2026-12-01', endDate: '2026-12-31', threshold: 45, notifyLow: true, reportTab: 'Student Report'
  },
  reducers: {
    setFilter(state, action) { state[action.payload.key] = action.payload.value },
    setFilters(state, action) { Object.assign(state, action.payload) },
    resetFilters(state) {
      state.search = ''; state.department = 'All Departments'; state.semester = 'All Semesters'; state.section = 'All Sections'
    }
  }
})
export const { setFilter, setFilters, resetFilters } = filtersSlice.actions
export default filtersSlice.reducer
