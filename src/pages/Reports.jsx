import { useDispatch, useSelector } from 'react-redux'
import { Download, SlidersHorizontal } from 'lucide-react'
import { setFilter } from '../features/filters/filtersSlice'
import { selectReportRecords, selectStudentSummaries, selectSubjectSummary, selectLowAttendance } from '../store/selectors'
import { BarChart, Donut } from '../components/Charts'
import { Button, Card, Field, Filters, PageTitle, Muted, Row, SectionTitle, Table, TableWrap, Pill, Progress, Empty, TwoCol, PageHeader } from '../styles/Components'
const csvEscape = v => `"${String(v??'').replaceAll('"','""')}"`
function exportCsv(rows){
 const columns=['date','studentId','studentName','subject','semester','section','status']
 const csv=[columns.join(','),...rows.map(r=>columns.map(c=>csvEscape(r[c])).join(','))].join('\n')
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a')
 a.href=url;a.download='attendance-report.csv';a.click();URL.revokeObjectURL(url)
}
export default function Reports(){
 const dispatch=useDispatch(),f=useSelector(s=>s.filters),rows=useSelector(selectReportRecords),subjects=useSelector(selectSubjectSummary),summaries=useSelector(selectStudentSummaries),low=useSelector(selectLowAttendance)
 const set=(key,value)=>dispatch(setFilter({key,value}))
 const total=rows.length,attended=rows.filter(r=>['P','PL','E'].includes(r.status)).length,percentage=total?Math.round(attended/total*1000)/10:0
 const tabs=['Student Report','Subject Report','Daily Report','Monthly Report']
 const groupedDates=Object.values(rows.reduce((a,r)=>{a[r.date] ||= {date:r.date,total:0,present:0,absent:0,late:0};a[r.date].total++;if(['P','PL','E'].includes(r.status))a[r.date].present++;if(r.status==='A')a[r.date].absent++;if(r.status==='L')a[r.date].late++;return a},{})).sort((a,b)=>a.date.localeCompare(b.date))
 return <div><PageHeader><div><PageTitle>Attendance Reports</PageTitle><Muted>Explore attendance trends and export filtered records.</Muted></div><Button onClick={()=>exportCsv(rows)}><Download size={15}/> Export CSV</Button></PageHeader>
  <Card style={{marginTop:18}}><Filters>
   <Field>Student<select value={f.reportStudent} onChange={e=>set('reportStudent',e.target.value)}><option>All Students</option>{summaries.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
   <Field>Subject<select value={f.reportSubject} onChange={e=>set('reportSubject',e.target.value)}>{['All Subjects','Data Structures','DBMS','Web Technology','Computer Networks','Mathematics'].map(x=><option key={x}>{x}</option>)}</select></Field>
   <Field>Semester<select value={f.reportSemester} onChange={e=>set('reportSemester',e.target.value)}>{['All Semesters','1st','2nd','3rd','4th','5th','6th','7th','8th'].map(x=><option key={x}>{x}</option>)}</select></Field>
   <Field>From<input type="date" value={f.startDate} onChange={e=>set('startDate',e.target.value)}/></Field>
   <Field>To<input type="date" value={f.endDate} onChange={e=>set('endDate',e.target.value)}/></Field>
  </Filters>
  <div style={{display:'flex',gap:5,borderBottom:'1px solid #e6eef1',marginBottom:17,overflowX:'auto',WebkitOverflowScrolling:'touch'}}>{tabs.map(t=><button key={t} onClick={()=>set('reportTab',t)} style={{border:0,borderBottom:f.reportTab===t?'3px solid #238ba4':'3px solid transparent',background:'none',padding:'10px 13px',whiteSpace:'nowrap',fontWeight:700,color:f.reportTab===t?'#17617a':'#6d828e',fontSize:12}}>{t}</button>)}</div>
  <TwoCol $cols="minmax(0,.8fr) minmax(0,1.2fr)" $gap={13} style={{marginBottom:15}}>
   <Card><SectionTitle>Attendance Percentage</SectionTitle><div style={{display:'flex',justifyContent:'center',padding:8}}><Donut value={percentage} label="Attended"/></div><Muted style={{textAlign:'center'}}>{attended} attended out of {total} records</Muted></Card>
   <BarChart data={subjects}/>
  </TwoCol>
  {f.reportTab==='Student Report'&&<><SectionTitle>Student attendance summary</SectionTitle><TableWrap><Table $min="700px"><thead><tr><th>Student</th><th>Department</th><th>Classes</th><th>Present</th><th>Absent</th><th>Attendance %</th></tr></thead><tbody>{summaries.filter(s=>s.total).map(s=><tr key={s.id}><td data-label="Student"><span><b>{s.name}</b><br/><small>{s.id}</small></span></td><td data-label="Department">{s.department}</td><td data-label="Classes">{s.total}</td><td data-label="Present">{s.present+s.internship+s.engagement}</td><td data-label="Absent">{s.absent}</td><td data-label="Attendance %" data-full style={{minWidth:130}}><b style={{color:s.percentage<f.threshold?'#d45d66':'#168c70'}}>{s.percentage}%</b><Progress $value={s.percentage} $color={s.percentage<f.threshold?'#df777d':'#22a887'}/></td></tr>)}</tbody></Table>{!summaries.some(s=>s.total)&&<Empty>No attendance records available.</Empty>}</TableWrap></>}
  {f.reportTab==='Subject Report'&&<><SectionTitle>Subject-wise attendance</SectionTitle><TableWrap><Table><thead><tr><th>Subject</th><th>Records</th><th>Attended</th><th>Absent</th><th>Percentage</th></tr></thead><tbody>{subjects.map(s=><tr key={s.subject}><td data-label="Subject">{s.subject}</td><td data-label="Records">{s.total}</td><td data-label="Attended">{s.attended}</td><td data-label="Absent">{s.absent}</td><td data-label="Percentage">{s.percentage}%</td></tr>)}</tbody></Table>{!subjects.length&&<Empty>No subject data found.</Empty>}</TableWrap></>}
  {(f.reportTab==='Daily Report'||f.reportTab==='Monthly Report')&&<><SectionTitle>{f.reportTab==='Daily Report'?'Daily attendance':'Monthly attendance'} summary</SectionTitle><TableWrap><Table><thead><tr><th>Date</th><th>Total</th><th>Attended</th><th>Absent</th><th>Attendance %</th></tr></thead><tbody>{groupedDates.map(d=><tr key={d.date}><td data-label="Date">{d.date}</td><td data-label="Total">{d.total}</td><td data-label="Attended">{d.present}</td><td data-label="Absent">{d.absent}</td><td data-label="Attendance %">{Math.round(d.present/d.total*100)}%</td></tr>)}</tbody></Table>{!groupedDates.length&&<Empty>No records in the selected range.</Empty>}</TableWrap></>}
  </Card>
  <Card style={{marginTop:14}}><Row><SectionTitle>Students below {f.threshold}%</SectionTitle><Pill $bg="#fff0e0" $color="#c47d2d">{low.length} students</Pill></Row>
   <div style={{display:'flex',alignItems:'center',gap:12,margin:'12px 0 18px',maxWidth:350}}><Field style={{flex:1}}>Attendance threshold (%)<input type="number" min="1" max="100" value={f.threshold} onChange={e=>set('threshold',Math.max(1,Math.min(100,Number(e.target.value))))}/></Field></div>
   <TableWrap><Table><thead><tr><th>Student</th><th>Department</th><th>Attendance</th><th>Status</th></tr></thead><tbody>{low.map(s=><tr key={s.id}><td data-label="Student"><span>{s.name} <small>({s.id})</small></span></td><td data-label="Department">{s.department}</td><td data-label="Attendance">{s.percentage}%</td><td data-label="Status"><Pill $bg="#fde9e9" $color="#cb5c64">Below threshold</Pill></td></tr>)}</tbody></Table>{!low.length&&<Empty>No students currently fall below the threshold.</Empty>}</TableWrap>
  </Card>
 </div>
}
