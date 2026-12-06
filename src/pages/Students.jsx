import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import { addStudent, updateStudent, deleteStudent } from '../features/students/studentsSlice'
import { setFilter } from '../features/filters/filtersSlice'
import { selectFilteredStudents } from '../store/selectors'
import StudentModal from '../components/StudentModal'
import { Button, Card, Field, Filters, PageTitle, Muted, Row, Search as SearchInput, Table, TableWrap, Empty, PageHeader, IconButton } from '../styles/Components'
export default function Students(){
 const dispatch=useDispatch(), students=useSelector(selectFilteredStudents), f=useSelector(s=>s.filters)
 const [modal,setModal]=useState(false),[editing,setEditing]=useState(null)
 const set=(key,value)=>dispatch(setFilter({key,value}))
 const save=form=>{
   const duplicate=useSelector // deliberately handled through current list below
   const all=students
   if(!editing && all.some(s=>s.id.toLowerCase()===form.id.toLowerCase())){alert('A student with this ID already exists.');return}
   dispatch(editing?updateStudent(form):addStudent(form));setModal(false);setEditing(null)
 }
 const edit=s=>{setEditing(s);setModal(true)}
 const remove=s=>{if(confirm(`Delete ${s.name}? Attendance records will remain in reports.`))dispatch(deleteStudent(s.id))}
 return <div><PageHeader><div><PageTitle>Student Management</PageTitle><Muted>Add, update and organize student records.</Muted></div><Button onClick={()=>{setEditing(null);setModal(true)}}><Plus size={15}/> Add Student</Button></PageHeader>
  <Card style={{marginTop:18}}><Filters>
   <Field>Search by ID or name<div style={{position:'relative'}}><Search size={14} style={{position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'#82949e',pointerEvents:'none'}}/><SearchInput style={{paddingLeft:31}} placeholder="Search students..." value={f.search} onChange={e=>set('search',e.target.value)}/></div></Field>
   <Field>Department<select value={f.department} onChange={e=>set('department',e.target.value)}>{['All Departments','CSE','ECE','IT','EEE','ME','BBA'].map(x=><option key={x}>{x}</option>)}</select></Field>
   <Field>Semester<select value={f.semester} onChange={e=>set('semester',e.target.value)}>{['All Semesters','1st','2nd','3rd','4th','5th','6th','7th','8th'].map(x=><option key={x}>{x}</option>)}</select></Field>
   <Field>Section<select value={f.section} onChange={e=>set('section',e.target.value)}>{['All Sections','A','B','C','D'].map(x=><option key={x}>{x}</option>)}</select></Field>
  </Filters>
  <TableWrap><Table $min="760px"><thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Semester</th><th>Section</th><th>Email</th><th>Actions</th></tr></thead><tbody>
   {students.map(s=><tr key={s.id}><td data-label="ID"><b>{s.id}</b></td><td data-label="Name">{s.name}</td><td data-label="Department">{s.department}</td><td data-label="Semester">{s.semester}</td><td data-label="Section">{s.section}</td><td data-label="Email">{s.email}</td><td data-label="Actions"><div style={{display:'flex',gap:7}}><IconButton title="Edit" aria-label="Edit student" $bg="#58a8c5" onClick={()=>edit(s)}><Pencil size={14}/></IconButton><IconButton title="Delete" aria-label="Delete student" $bg="#df777d" onClick={()=>remove(s)}><Trash2 size={14}/></IconButton></div></td></tr>)}
  </tbody></Table>{!students.length&&<Empty>No students match your search.</Empty>}</TableWrap>
  <Muted>Showing {students.length} student records</Muted></Card>
  {modal&&<StudentModal student={editing} onClose={()=>setModal(false)} onSave={save}/>}
 </div>
}
