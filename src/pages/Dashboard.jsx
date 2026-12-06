import { useSelector } from 'react-redux'
import { Users, UserCheck, UserX, Clock3, AlertTriangle, ArrowRight } from 'lucide-react'
import { selectDashboardStats, selectLowAttendance } from '../store/selectors'
import { AttendanceOverview } from '../components/Charts'
import { Card, Grid, PageTitle, Muted, StatCard, StatIcon, StatLabel, StatValue, SectionTitle, Row, Button, Table, TableWrap, Pill, Progress, TwoCol, PageHeader } from '../styles/Components'
export default function Dashboard({setPage}) {
 const stats=useSelector(selectDashboardStats), low=useSelector(selectLowAttendance), threshold=useSelector(s=>s.filters.threshold)
 const items=[['Total Students',stats.total,Users,'#e4f2fb','#318dbb'],['Present',stats.present,UserCheck,'#dcf5ed','#1aa17d'],['Absent',stats.absent,UserX,'#fde9e9','#d75c68'],['Late',stats.late,Clock3,'#fff0dd','#e29b42']]
 return <div>
  <Row style={{marginBottom:20}}><div><PageTitle>Welcome back! 👋</PageTitle><Muted>Here’s what’s happening with your attendance today.</Muted></div><Pill>MON, DEC 08, 2026</Pill></Row>
  <Grid>{items.map(([label,value,Icon,bg,color])=><StatCard key={label}><StatIcon $bg={bg} $color={color}><Icon size={21}/></StatIcon><div><StatLabel>{label}</StatLabel><StatValue $color={color}>{value}</StatValue></div></StatCard>)}</Grid>
  <TwoCol $cols="minmax(0,1.25fr) minmax(0,.9fr)" style={{marginTop:14}}>
   <AttendanceOverview stats={stats}/>
   <Card style={{background:'linear-gradient(130deg,#f3fbff,#e4f5fc)'}}><Row><SectionTitle>Students below {threshold}%</SectionTitle><AlertTriangle color="#e6a044"/></Row>
    <div style={{fontSize:38,fontWeight:800,fontFamily:'Manrope',color:'#d65e68'}}>{low.length}</div><Muted>Students may need attendance support.</Muted>
    {low.slice(0,3).map(s=><div key={s.id} style={{display:'flex',justifyContent:'space-between',fontSize:12,marginTop:10}}><span>{s.name}</span><b style={{color:'#d65e68'}}>{s.percentage}%</b></div>)}
    <Button $secondary style={{marginTop:16}} onClick={()=>setPage('reports')}>View report <ArrowRight size={14}/></Button>
   </Card>
  </TwoCol>
  <Card style={{marginTop:14}}><Row><SectionTitle>Quick student overview</SectionTitle><Button $secondary onClick={()=>setPage('students')}>Manage students <ArrowRight size={14}/></Button></Row>
   <TableWrap><Table><thead><tr><th>ID</th><th>Student</th><th>Department</th><th>Semester</th><th>Section</th><th>Attendance</th></tr></thead><tbody>
   {useSelector(s=>s.students.items).slice(0,5).map(s=><tr key={s.id}><td data-label="ID">{s.id}</td><td data-label="Student"><b>{s.name}</b></td><td data-label="Department">{s.department}</td><td data-label="Semester">{s.semester}</td><td data-label="Section">{s.section}</td><td data-label="Attendance"><Pill $bg="#e5f5ef" $color="#168a6d">Enrolled</Pill></td></tr>)}
   </tbody></Table></TableWrap>
  </Card>
 </div>
}
