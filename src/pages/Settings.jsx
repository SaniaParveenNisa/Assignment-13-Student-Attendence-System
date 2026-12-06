import { useDispatch, useSelector } from 'react-redux'
import { Bell, Download, Database, SlidersHorizontal } from 'lucide-react'
import { setFilter } from '../features/filters/filtersSlice'
import { Button, Card, Field, PageTitle, Muted, Row, SectionTitle, Pill, TwoCol } from '../styles/Components'
export default function Settings(){
 const dispatch=useDispatch(),f=useSelector(s=>s.filters)
 const set=(key,value)=>dispatch(setFilter({key,value}))
 const downloadBackup=()=>{
  const state=JSON.stringify({students:JSON.parse(localStorage.getItem('attendly_students')||'[]'),attendance:JSON.parse(localStorage.getItem('attendly_attendance')||'[]')},null,2)
  const url=URL.createObjectURL(new Blob([state],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='attendly-backup.json';a.click();URL.revokeObjectURL(url)
 }
 return <div><PageTitle>Settings</PageTitle><Muted>Configure attendance rules and manage your local data.</Muted>
  <TwoCol style={{marginTop:18}}>
   <Card><Row><SectionTitle><SlidersHorizontal size={17} style={{verticalAlign:'middle',marginRight:7}}/>Attendance rules</SectionTitle><Pill>Preferences</Pill></Row>
    <Field>Low attendance threshold (%)<input type="number" min="1" max="100" value={f.threshold} onChange={e=>set('threshold',Math.max(1,Math.min(100,Number(e.target.value))))}/></Field>
    <label style={{display:'flex',alignItems:'center',gap:9,fontSize:13,marginTop:17}}><input type="checkbox" checked={f.notifyLow} onChange={e=>set('notifyLow',e.target.checked)}/> Notify when students fall below threshold</label>
    <Muted>Students with attendance below this percentage appear in dashboard alerts and reports.</Muted>
   </Card>
   <Card><SectionTitle><Database size={17} style={{verticalAlign:'middle',marginRight:7}}/>Data & export</SectionTitle><Muted>Student and attendance data is saved in this browser using localStorage.</Muted>
    <Button style={{marginTop:17}} onClick={downloadBackup}><Download size={15}/> Download JSON backup</Button>
    <Muted>Keep a backup before clearing browser data. CSV exports are available on the Reports page.</Muted>
   </Card>
  </TwoCol>
  <Card style={{marginTop:14}}><SectionTitle>About this application</SectionTitle><p style={{fontSize:13,color:'#5d7480',lineHeight:1.8}}>Attendly is a Redux Toolkit-powered student attendance management system. It uses centralized student, attendance, filter, and settings state, memoized selectors, asynchronous thunks, development action logging, and browser persistence.</p><Pill $bg="#e4f5ee" $color="#18866b">Redux Toolkit · Styled Components · Vite</Pill></Card>
 </div>
}
