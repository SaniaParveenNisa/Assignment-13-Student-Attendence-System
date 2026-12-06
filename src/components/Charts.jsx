import { Card, SectionTitle, Row, Pill } from '../styles/Components'
export function Donut({value=0,label='Overall',size=126}) {
  const safe = Math.max(0,Math.min(100,value))
  return <div style={{width:size,height:size,borderRadius:'50%',background:`conic-gradient(#20a887 ${safe*3.6}deg,#e9a6a1 ${safe*3.6}deg 360deg)`,display:'grid',placeItems:'center',flexShrink:0}}>
    <div style={{width:size-22,height:size-22,borderRadius:'50%',background:'#fff',display:'grid',placeContent:'center',textAlign:'center'}}>
      <b style={{fontFamily:'Manrope',fontSize:22,color:'#173c4e'}}>{safe}%</b><small style={{fontSize:10,color:'#758994'}}>{label}</small>
    </div>
  </div>
}
export function AttendanceOverview({stats}) {
  return <Card><SectionTitle>Attendance Overview</SectionTitle><Row style={{justifyContent:'space-around',rowGap:16}}>
    <Donut value={stats.presentRate}/><div style={{display:'grid',gap:13,fontSize:12,minWidth:110}}>
      <span><Pill $bg="#d9f4eb" $color="#159875">●</Pill> Present <b style={{float:'right'}}>{stats.presentRate}%</b></span>
      <span><Pill $bg="#fde7e7" $color="#dc646b">●</Pill> Absent <b style={{float:'right'}}>{stats.absentRate}%</b></span>
      <span><Pill $bg="#fff0d9" $color="#d99037">●</Pill> Late <b style={{float:'right'}}>{stats.lateRate}%</b></span>
    </div></Row></Card>
}
export function BarChart({data}) {
  const max = Math.max(100,...data.map(d=>d.percentage||0))
  return <Card><SectionTitle>Subject-wise Attendance</SectionTitle>
    <div style={{height:175,display:'flex',alignItems:'end',gap:'clamp(4px,2vw,15px)',padding:'8px 4px 0',borderBottom:'1px solid #e7eef1'}}>
      {data.length ? data.map(d=><div key={d.subject} style={{flex:1,height:'100%',display:'flex',flexDirection:'column',justifyContent:'end',alignItems:'center',gap:6,minWidth:0}}>
        <b style={{fontSize:10,color:'#607987'}}>{d.percentage}%</b><div title={`${d.subject}: ${d.percentage}%`} style={{height:`${Math.max(4,d.percentage/max*125)}px`,width:'65%',maxWidth:48,background:'#65abc6',borderRadius:'5px 5px 0 0'}}/>
        <small style={{fontSize:9,color:'#607987',textAlign:'center',overflowWrap:'anywhere'}}>{d.subject.split(' ').map(x=>x.slice(0,5)).join(' ')}</small>
      </div>) : <p style={{color:'#82949e',fontSize:12}}>No subject data in this date range.</p>}
    </div>
  </Card>
}
