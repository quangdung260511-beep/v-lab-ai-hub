import { Atom, Beaker, BookOpen, ChartNoAxesCombined, ChevronLeft, FlaskConical, GraduationCap, Home, ScanEye, Sparkles } from "lucide-react";
import type { PageId } from "../types";

const groups = [
  { title: "KHÔNG GIAN", items: [{id:"overview" as PageId,label:"Tổng quan",Icon:Home}] },
  { title: "PHÒNG THÍ NGHIỆM", items: [{id:"physics" as PageId,label:"Phòng thí nghiệm Vật lí",Icon:Atom},{id:"chemistry" as PageId,label:"Phòng thí nghiệm Hóa học",Icon:Beaker}] },
  { title: "HỌC TẬP", items: [{id:"curriculum" as PageId,label:"Thư viện kiến thức",Icon:BookOpen},{id:"academy" as PageId,label:"Science Academy",Icon:GraduationCap}] },
  { title: "NGHIÊN CỨU", items: [{id:"research" as PageId,label:"Research Studio",Icon:ChartNoAxesCombined},{id:"vision" as PageId,label:"AI Vision Lab",Icon:ScanEye}] },
  { title: "TRỢ LÝ SỐ", items: [{id:"assistant" as PageId,label:"AI Science Assistant",Icon:Sparkles}] }
];

export default function Sidebar({active,onNavigate,collapsed,onToggle}:{active:PageId;onNavigate:(id:PageId)=>void;collapsed:boolean;onToggle:()=>void}) {
  return <aside className={`sidebar ${collapsed?"collapsed":""}`}>
    <div className="brand">
      <div className="brand-mark"><FlaskConical size={21}/></div>
      {!collapsed && <div><b>V-LAB <span>AI HUB</span></b><small>SCIENCE PLATFORM 2.0</small></div>}
      <button className="collapse-btn" onClick={onToggle} title="Thu gọn menu"><ChevronLeft size={16}/></button>
    </div>
      <div className="workspace-chip"><span className="status-dot"/> {!collapsed && "KHÔNG GIAN CÁ NHÂN"}</div>
    <nav>
      {groups.map(group=><div className="nav-group" key={group.title}>
        {!collapsed && <div className="nav-heading">{group.title}</div>}
        {group.items.map(({id,label,Icon})=><button key={id} className={`nav-item ${active===id?"active":""}`} onClick={()=>onNavigate(id)} title={collapsed?label:undefined} aria-current={active===id?"page":undefined}>
          <Icon size={18}/>{!collapsed&&<span>{label}</span>}{!collapsed&&active===id&&<i/>}
        </button>)}
      </div>)}
    </nav>
    {!collapsed&&<div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon">✦</div><b>Không gian khám phá</b><p>Mỗi thí nghiệm là một câu hỏi khoa học mới.</p><span>V-LAB 2.0 · KHOA HỌC MỞ</span></div><div className="user-mini"><div className="avatar">D</div><div><b>Nhà nghiên cứu</b><small>Không gian học tập</small></div><span className="online-dot"/></div></div>}
  </aside>
}
