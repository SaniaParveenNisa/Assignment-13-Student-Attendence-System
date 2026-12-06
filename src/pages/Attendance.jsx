import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CalendarDays, Save, CheckCircle2 } from 'lucide-react'
import { setFilter } from '../features/filters/filtersSlice'
import { upsertManyAttendance, saveAttendance } from '../features/attendance/attendanceSlice'
import { selectClassStudents, selectAttendance } from '../store/selectors'
import { Button, Card, Field, Filters, PageTitle, Muted, Row, Table, TableWrap, SectionTitle, Pill, Empty, StatusGroup } from '../styles/Components'
const statuses=[['P','Present','#1aa17d'],['A','Absent','#dd6a70'],['PL','Internship','#62a9cf'],['E','Engagement','#8799a4']]
export default function Attendance(){
 const dispatch=useDispatch(),students=useSelector(selectClassStudents),records=useSelector(selectAttendance),f=useSelector(s=>s.filters),saveStatus=useSelector(s=>s.attendance.saveStatus)
 const [draft,setDraft]=useState({})
 const set=(key,value)=>dispatch(setFilter({key,value}))
 const getStatus=id=>draft[id] || records.find(r=>r.studentId===id&&r.subject===f.subject&&r.date===f.date)?.status || ''
 const counts=students.reduce((a,s)=>{a[getStatus(s.id)]=(a[getStatus(s.id)]||0)+1;return a},{})
 const update=(id,status)=>setDraft(d=>({...d,[id]:status}))
 const submit=async()=>{
  if(!students.length){alert('No students are registered for this semester and section.');return}
  const entries=students.filter(s=>getStatus(s.id)).map(s=>({studentId:s.id,subject:f.subject,date:f.date,status:getStatus(s.id),semester:f.classSemester,section:f.classSection}))
  if(!entries.length){alert('Mark attendance for at least one student.');return}
  dispatch(upsertManyAttendance(entries))
  const all=[...records.filter(r=>!(r.date===f.date&&r.subject===f.subject&&students.some(s=>s.id===r.studentId))),...entries]
  await dispatch(saveAttendance(all))
  setDraft({})
 }
 return <div><div><PageTitle>Mark Attendance</PageTitle><Muted>Choose a class, mark each student, and save the attendance record.</Muted></div>
  <Card style={{marginTop:18}}><Filters>
   <Field><span>Date</span><input type="date" value={f.date} onChange={e=>set('date',e.target.value)}/></Field>
   <Field>Subject<select value={f.subject} onChange={e=>set('subject',e.target.value)}>{['Data Structures','DBMS','Web Technology','Computer Networks','Mathematics'].map(x=><option key={x}>{x}</option>)}</select></Field>
   <Field>Semester<select value={f.classSemester} onChange={e=>set('classSemester',e.target.value)}>{['1st','2nd','3rd','4th','5th','6th','7th','8th'].map(x=><option key={x}>{x}</option>)}</select></Field>
   <Field>Section<select value={f.classSection} onChange={e=>set('classSection',e.target.value)}>{['A','B','C','D'].map(x=><option key={x}>{x}</option>)}</select></Field>
  </Filters>
  <Row style={{marginBottom:12}}><SectionTitle>Class register · {students.length} students</SectionTitle><Button onClick={submit} disabled={saveStatus==='loading'}><Save size={15}/>{saveStatus==='loading'?'Saving...':'Update Attendance'}</Button></Row>
  <div style={{display:'flex',gap:7,flexWrap:'wrap',marginBottom:14}}>{statuses.map(([key,label,color])=><Pill key={key} $bg={color+'20'} $color={color}>{label}: {counts[key]||0}</Pill>)}</div>
  <TableWrap><Table $min="560px"><thead><tr><th>Roll No</th><th>Name</th><th>Department</th><th>Attendance status</th></tr></thead><tbody>
   {students.map(s=><tr key={s.id}><td data-label="Roll No"><b>{s.id}</b></td><td data-label="Name">{s.name}</td><td data-label="Department">{s.department}</td><td data-label="Status" data-full><StatusGroup>{statuses.map(([key,label,color])=><button key={key} title={label} onClick={()=>update(s.id,key)} style={{border:0,borderRadius:7,minWidth:40,padding:'8px 10px',fontWeight:800,fontSize:11,color:getStatus(s.id)===key?'#fff':color,background:getStatus(s.id)===key?color:color+'20'}}>{key}</button>)}</StatusGroup></td></tr>)}
  </tbody></Table>{!students.length&&<Empty>No students found for {f.classSemester} Semester, Section {f.classSection}. Add students or change the class filters.</Empty>}</TableWrap>
  <Row style={{marginTop:14}}><Muted>P = Present · A = Absent · PL = Internship placed · E = Official Engagement</Muted>{saveStatus==='succeeded'&&<Pill $bg="#def5eb" $color="#168b6d"><CheckCircle2 size={12}/> Saved successfully</Pill>}</Row>
  </Card>
 </div>
}
