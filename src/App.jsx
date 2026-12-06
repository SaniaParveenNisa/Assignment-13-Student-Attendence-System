import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Menu, Bell, Search } from 'lucide-react'
import SideNavigation from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Attendance from './pages/Attendance'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import { fetchStudents } from './features/students/studentsSlice'
import { Topbar, Main, Shell, NavBackdrop, MenuButton, Search as SearchInput } from './styles/Components'
import { setFilter } from './features/filters/filtersSlice'

export default function App(){
 const [page,setPage]=useState('dashboard'),[open,setOpen]=useState(false)
 const dispatch=useDispatch()
 useEffect(()=>{dispatch(fetchStudents())},[dispatch])

 // Mobile drawer: lock background scroll, close on Escape and when the screen grows to desktop size
 useEffect(()=>{
  document.body.classList.toggle('no-scroll',open)
  if(!open) return
  const onKey=e=>e.key==='Escape'&&setOpen(false)
  const onResize=()=>window.innerWidth>850&&setOpen(false)
  window.addEventListener('keydown',onKey);window.addEventListener('resize',onResize)
  return()=>{window.removeEventListener('keydown',onKey);window.removeEventListener('resize',onResize);document.body.classList.remove('no-scroll')}
 },[open])
 useEffect(()=>{window.scrollTo(0,0)},[page])

 const Page={dashboard:Dashboard,students:Students,attendance:Attendance,reports:Reports,settings:Settings}[page]
 return <Shell>
  <SideNavigation page={page} setPage={setPage} open={open} setOpen={setOpen}/>
  <NavBackdrop $open={open} onClick={()=>setOpen(false)} aria-hidden="true"/>
  <Main>
   <Topbar>
    <div style={{display:'flex',alignItems:'center',gap:10,flex:1,minWidth:0}}>
     <MenuButton onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}><Menu size={19}/></MenuButton>
     <div style={{position:'relative',width:'min(440px,100%)',minWidth:0}}><Search size={15} style={{position:'absolute',left:13,top:'50%',transform:'translateY(-50%)',color:'#8ba0aa',pointerEvents:'none'}}/><SearchInput placeholder="Search students by ID or name..." style={{paddingLeft:37}} onChange={e=>{dispatch(setFilter({key:'search',value:e.target.value}));if(page!=='students')setPage('students')}}/></div>
    </div>
    <div style={{display:'flex',alignItems:'center',gap:15,color:'#426170',flexShrink:0}}><Bell className="topbar-bell" size={19}/><div style={{width:34,height:34,borderRadius:'50%',background:'#4c9e91',display:'grid',placeItems:'center',color:'#fff',fontWeight:800,fontSize:12}}>SP</div></div>
   </Topbar>
   <Page setPage={setPage}/>
  </Main>
 </Shell>
}
