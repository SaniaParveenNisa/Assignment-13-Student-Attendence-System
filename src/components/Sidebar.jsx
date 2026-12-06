import { GraduationCap, LayoutDashboard, Users, ClipboardCheck, ChartNoAxesCombined, Settings, LogOut, BookOpen } from 'lucide-react'
import { Brand, Nav, NavButton, SideBottom, Sidebar } from '../styles/Components'
const items = [
  ['Dashboard','dashboard',LayoutDashboard],['Students','students',Users],['Attendance','attendance',ClipboardCheck],
  ['Reports','reports',ChartNoAxesCombined],['Settings','settings',Settings]
]
export default function SideNavigation({page,setPage,open,setOpen}) {
  return <Sidebar $open={open} aria-label="Main navigation">
    <Brand><GraduationCap size={34}/><div>Attendly</div><small>STUDENT PORTAL</small></Brand>
    <Nav>{items.map(([label,key,Icon])=><NavButton key={key} data-active={page===key} onClick={()=>{setPage(key);setOpen(false)}}><Icon size={17}/>{label}</NavButton>)}
      <NavButton onClick={()=>{setPage('dashboard');setOpen(false)}}><LogOut size={17}/>Logout</NavButton>
    </Nav>
    <SideBottom><BookOpen size={32}/><br/>Track · Manage · Excel</SideBottom>
  </Sidebar>
}
