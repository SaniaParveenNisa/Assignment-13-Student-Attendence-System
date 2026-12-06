import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button, Field, FormGrid, Modal, ModalBackdrop, Row } from '../styles/Components'
const blank = { id:'',name:'',department:'CSE',semester:'3rd',section:'A',email:'' }
export default function StudentModal({student,onClose,onSave}) {
  const [form,setForm] = useState(student || blank)
  useEffect(()=>setForm(student || blank),[student])
  const change = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = e => {e.preventDefault();onSave(form)}
  return <ModalBackdrop onMouseDown={e=>e.target===e.currentTarget&&onClose()}><Modal>
    <Row><h2 style={{fontFamily:'Manrope',fontSize:19,margin:0}}>{student?'Edit student':'Add student'}</h2><button onClick={onClose} style={{border:0,background:'none'}}><X/></button></Row>
    <form onSubmit={submit}><FormGrid>
      <Field>Student ID<input name="id" value={form.id} onChange={change} placeholder="STU013" required disabled={!!student}/></Field>
      <Field>Full name<input name="name" value={form.name} onChange={change} required placeholder="Student name"/></Field>
      <Field>Department<select name="department" value={form.department} onChange={change}>{['CSE','ECE','IT','EEE','ME','BBA'].map(x=><option key={x}>{x}</option>)}</select></Field>
      <Field>Semester<select name="semester" value={form.semester} onChange={change}>{['1st','2nd','3rd','4th','5th','6th','7th','8th'].map(x=><option key={x}>{x}</option>)}</select></Field>
      <Field>Section<select name="section" value={form.section} onChange={change}>{['A','B','C','D'].map(x=><option key={x}>{x}</option>)}</select></Field>
      <Field>Email<input name="email" type="email" value={form.email} onChange={change} required placeholder="name@college.com"/></Field>
    </FormGrid><Row style={{justifyContent:'end'}}><Button type="button" $secondary onClick={onClose}>Cancel</Button><Button type="submit">Save student</Button></Row></form>
  </Modal></ModalBackdrop>
}
