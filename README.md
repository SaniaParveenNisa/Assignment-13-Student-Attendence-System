# Attendly — Student Attendance Management System

A responsive React application built with Vite, Redux Toolkit, Styled Components and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build and test

```bash
npm run build
npm test
```

## Features

- Dashboard statistics, attendance overview, and low-attendance alerts.
- Student CRUD with ID, name, department, semester, section and email.
- Search and department/semester/section filters.
- Date, subject, semester and section selection for attendance.
- P / A / PL / E attendance marking.
- Duplicate prevention by student + subject + date. Re-marking updates the existing record.
- Student and subject summaries, date-range reports, daily/monthly summaries.
- Configurable low-attendance threshold and CSV/JSON export.
- Redux Toolkit slices, `configureStore`, `createAsyncThunk`, `extraReducers`, `useDispatch`, `useSelector`, memoized selectors, middleware, and localStorage persistence.
- Vitest tests for reducers and attendance calculations.

## Architecture

```text
src/
  components/       Shared sidebar, charts, student modal
  data/             Demo students, subjects, attendance
  features/
    students/       Student slice + fetch thunk
    attendance/     Attendance slice + save thunk
    filters/        Search, class and report filters
    settings/       Application settings
  pages/            Dashboard, Students, Attendance, Reports, Settings
  services/         Mock API layer
  store/            configureStore, middleware, memoized selectors
  styles/           Global styles and styled components
  test/             Reducer and selector tests
```

## Important implementation notes

- The API service is intentionally mocked so the assignment runs without a server. Replace `src/services/api.js` methods with real API calls when endpoints are available.
- Student and attendance records are persisted in localStorage. This is suitable for an assignment/demo, not multi-user production storage.
- Present (P), Internship placed (PL), and Official Engagement (E) count as attended. Absent (A) does not. A late status is included in dashboard calculations if records with status `L` are supplied; the assignment's four attendance buttons are P/A/PL/E.
- The date range is applied to report records. Student summary rows use each student's complete attendance history; use the selected date range in the report records and subject/daily tabs.
