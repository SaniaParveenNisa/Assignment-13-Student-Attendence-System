import styled, { css } from 'styled-components'
export const Shell = styled.div`min-height:100vh;min-height:100dvh;display:flex;padding:10px;gap:12px;max-width:1800px;margin:auto;@media(max-width:850px){padding:8px;gap:0}@media(max-width:480px){padding:6px}`
export const Sidebar = styled.aside`
 width:214px;flex-shrink:0;background:linear-gradient(165deg,#153e52,#0d2d3d);border-radius:16px;color:#fff;padding:22px 14px;display:flex;flex-direction:column;
 @media(min-width:851px){position:sticky;top:10px;align-self:flex-start;height:calc(100vh - 20px);height:calc(100dvh - 20px);overflow-y:auto}
 @media(max-width:850px){
  position:fixed;z-index:40;inset:8px auto 8px 8px;width:min(260px,82vw);overflow-y:auto;padding:18px 12px;
  transform:${p=>p.$open?'translateX(0)':'translateX(-115%)'};visibility:${p=>p.$open?'visible':'hidden'};
  transition:transform .25s ease,visibility .25s;box-shadow:${p=>p.$open?'0 10px 40px #102b3c55':'none'};
 }
`
export const NavBackdrop = styled.div`display:none;@media(max-width:850px){display:${p=>p.$open?'block':'none'};position:fixed;inset:0;background:#0a263866;z-index:30;}`
export const MenuButton = styled.button`display:none;border:0;background:#fff;padding:9px;border-radius:9px;flex-shrink:0;box-shadow:0 2px 8px #204d6012;@media(max-width:850px){display:grid;place-items:center}`
export const Brand = styled.div`text-align:center;font:800 19px Manrope;margin:2px 0 38px;letter-spacing:-.6px;& small{display:block;font:500 11px 'DM Sans';opacity:.7;margin-top:5px}`
export const Nav = styled.nav`display:grid;gap:7px;`
export const NavButton = styled.button`
 display:flex;align-items:center;gap:12px;border:0;border-radius:9px;padding:11px 12px;color:#d9e9ef;background:transparent;text-align:left;font-weight:600;font-size:13px;
 &:hover,&[data-active="true"]{background:#4c9bb5;color:#fff}
`
export const SideBottom = styled.div`margin-top:auto;text-align:center;color:#d3e5ec;font-size:11px;line-height:1.6;opacity:.8;padding-top:25px`
export const Main = styled.main`min-width:0;flex:1;padding:8px 10px 18px;@media(max-width:850px){padding:4px 2px 18px}`
export const Topbar = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 22px;@media(max-width:850px){margin-bottom:16px}@media(max-width:480px){.topbar-bell{display:none}}`
export const Search = styled.input`width:100%;max-width:440px;border:1px solid #dce8ed;background:#fff;border-radius:11px;padding:12px 15px;outline:none;color:#17384a;&:focus{border-color:#50a8b8;box-shadow:0 0 0 3px #50a8b822}`
export const PageTitle = styled.h1`font:800 clamp(21px,2.5vw,29px) Manrope;margin:0;color:#102b3c;letter-spacing:-1px;`
export const Muted = styled.p`color:#718795;margin:5px 0 0;font-size:13px;`
export const Card = styled.section`background:#fff;border:1px solid #e1edf1;border-radius:14px;padding:17px;box-shadow:0 5px 18px #204d6010;min-width:0;@media(max-width:480px){padding:13px;border-radius:12px}`
export const Grid = styled.div`display:grid;grid-template-columns:repeat(${p=>p.$cols||4},minmax(0,1fr));gap:13px;@media(max-width:1050px){grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:340px){grid-template-columns:1fr}@media(max-width:560px){gap:10px}`
export const TwoCol = styled.div`display:grid;grid-template-columns:${p=>p.$cols||'repeat(2,minmax(0,1fr))'};gap:${p=>p.$gap||14}px;@media(max-width:900px){grid-template-columns:minmax(0,1fr)}`
export const StatCard = styled(Card)`display:flex;align-items:center;gap:13px;padding:17px 16px;@media(max-width:560px){padding:12px;gap:10px}`
export const StatIcon = styled.div`width:42px;height:42px;border-radius:13px;background:${p=>p.$bg||'#e8f5f8'};color:${p=>p.$color||'#2f91ac'};display:grid;place-items:center;flex-shrink:0;`
export const StatLabel = styled.div`font-size:12px;color:#647b88;font-weight:600;`
export const StatValue = styled.div`font:800 25px Manrope;color:${p=>p.$color||'#14384a'};margin-top:3px;@media(max-width:560px){font-size:21px}`
export const SectionTitle = styled.h3`font:800 16px Manrope;margin:0 0 15px;color:#17384a;`
export const Row = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;`
export const PageHeader = styled(Row)`@media(max-width:560px){&>button{width:100%;justify-content:center}}`
export const Button = styled.button`
 border:0;border-radius:9px;padding:10px 14px;background:${p=>p.$secondary?'#eaf3f6':'#153f53'};color:${p=>p.$secondary?'#21485a':'#fff'};font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:7px;
 &:hover{filter:brightness(1.08)} &:disabled{opacity:.55;cursor:not-allowed}
`
export const Field = styled.label`display:grid;gap:6px;font-size:11px;font-weight:700;color:#5e7481;min-width:0;input,select{width:100%;border:1px solid #dce7eb;border-radius:9px;padding:10px 11px;background:#fff;color:#17384a;outline:none;min-width:0;&:focus{border-color:#55a9b9}}`
export const Filters = styled.div`display:flex;align-items:end;gap:9px;flex-wrap:wrap;margin:13px 0 16px;&>*{flex:1;min-width:125px}@media(max-width:560px){&>*{flex:1 1 calc(50% - 9px);min-width:0}&>*:first-child{flex-basis:100%}}@media(max-width:340px){&>*{flex-basis:100%}}`
export const TableWrap = styled.div`width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #e6eef1;border-radius:10px;@media(max-width:640px){border:0;border-radius:0;overflow:visible}`
export const Table = styled.table`border-collapse:collapse;width:100%;min-width:${p=>p.$min||'680px'};font-size:12px;th{background:#f3f8fa;color:#58707e;font-size:11px;text-align:left;font-weight:800;white-space:nowrap}th,td{padding:12px 11px;border-bottom:1px solid #e9eff2}tr:last-child td{border-bottom:0}tbody tr:hover{background:#f8fbfc}td{color:#294858}
 @media(max-width:640px){
  min-width:0;
  thead{display:none}
  tbody,tr{display:block}
  tr{border:1px solid #e6eef1;border-radius:11px;padding:6px 12px;margin-bottom:10px;background:#fff}
  tbody tr:hover{background:#fff}
  tr:last-child td,td{border-bottom:0}
  td{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:7px 0;text-align:right;overflow-wrap:anywhere;min-width:0!important}
  td+td{border-top:1px dashed #edf2f4}
  td::before{content:attr(data-label);flex-shrink:0;font-size:11px;font-weight:800;color:#58707e;text-align:left}
  td[data-full]{flex-direction:column;align-items:stretch;gap:7px;text-align:left}
 }
`
export const Pill = styled.span`display:inline-flex;align-items:center;justify-content:center;border-radius:7px;padding:5px 8px;font-size:10px;font-weight:800;background:${p=>p.$bg||'#e8f4f7'};color:${p=>p.$color||'#24576a'};min-width:29px;`
export const Progress = styled.div`height:8px;background:#edf2f4;border-radius:99px;overflow:hidden;margin-top:7px;&:after{content:'';display:block;width:${p=>p.$value||0}%;height:100%;background:${p=>p.$color||'#24aa8c'};border-radius:99px}`
export const ModalBackdrop = styled.div`position:fixed;inset:0;background:#0a2638a8;display:grid;place-items:center;padding:16px;z-index:50;@media(max-width:560px){padding:10px;place-items:end center}`
export const Modal = styled.div`width:min(520px,100%);background:#fff;border-radius:16px;padding:22px;box-shadow:0 20px 70px #001a2c55;max-height:90vh;max-height:92dvh;overflow:auto;@media(max-width:480px){padding:18px 16px;border-radius:16px}`
export const FormGrid = styled.div`display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0;@media(max-width:500px){grid-template-columns:1fr}`
export const Empty = styled.div`padding:28px;text-align:center;color:#82949e;font-size:13px;`
export const StatusGroup = styled.div`display:flex;gap:7px;flex-wrap:wrap;@media(max-width:640px){&>button{flex:1 1 0;min-height:40px}}`
export const IconButton = styled.button`border:0;border-radius:7px;padding:8px;color:#fff;display:inline-grid;place-items:center;background:${p=>p.$bg};@media(max-width:850px){min-width:40px;min-height:40px}`
