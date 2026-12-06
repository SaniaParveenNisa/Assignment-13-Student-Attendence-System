import { describe, it, expect } from 'vitest'
import attendanceReducer, { upsertAttendance } from '../features/attendance/attendanceSlice'
import { selectStudentSummaries, selectDashboardStats } from '../store/selectors'
import studentsReducer, { addStudent } from '../features/students/studentsSlice'

describe('attendance reducer',()=>{
 it('updates an existing student/subject/date record instead of duplicating it',()=>{
  const initial={records:[{id:'1',studentId:'STU1',subject:'DBMS',date:'2026-12-01',status:'A'}],saveStatus:'idle',error:null}
  const next=attendanceReducer(initial,upsertAttendance({studentId:'STU1',subject:'DBMS',date:'2026-12-01',status:'P'}))
  expect(next.records).toHaveLength(1)
  expect(next.records[0].status).toBe('P')
 })
 it('adds a new attendance record',()=>{
  const next=attendanceReducer({records:[],saveStatus:'idle',error:null},upsertAttendance({studentId:'STU1',subject:'DBMS',date:'2026-12-01',status:'P'}))
  expect(next.records).toHaveLength(1)
 })
})
describe('student reducer',()=>{
 it('adds a student',()=>{
  const next=studentsReducer({items:[],status:'idle',error:null},addStudent({id:'STU9',name:'Test',department:'CSE',semester:'1st',section:'A',email:'test@test.com'}))
  expect(next.items[0].name).toBe('Test')
 })
})
describe('attendance selectors',()=>{
 it('counts attended records and calculates percentages',()=>{
  const state={students:{items:[{id:'1',name:'A',department:'CSE'}]},attendance:{records:[
   {studentId:'1',status:'P'},{studentId:'1',status:'A'},{studentId:'1',status:'PL'},{studentId:'1',status:'E'}
  ]},filters:{threshold:45}}
  expect(selectStudentSummaries(state)[0].percentage).toBe(75)
  expect(selectDashboardStats(state).present).toBe(1)
 })
})
