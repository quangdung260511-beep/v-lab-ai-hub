import { Atom, Beaker, BookOpen, ChartNoAxesCombined, ChevronLeft, GraduationCap, Home, ScanEye, Sparkles } from "lucide-react";
import type { PageId } from "../types";

const groups = [
  { title: "KHÁM PHÁ", tone: "cyan", items: [{ id: "overview" as PageId, label: "Tổng quan", detail: undefined, Icon: Home }] },
  { title: "LỚP 10–12 · VẬT LÍ", tone: "cyan", items: [{ id: "physics" as PageId, label: "Phòng thí nghiệm Vật lí", detail: "11 hoạt động", Icon: Atom }] },
  { title: "LỚP 10–12 · HÓA HỌC", tone: "emerald", items: [{ id: "chemistry" as PageId, label: "Phòng thí nghiệm Hóa học", detail: "5 hoạt động", Icon: Beaker }] },
  { title: "HỌC TẬP", tone: "sky", items: [{ id: "curriculum" as PageId, label: "Thư viện kiến thức", detail: "26 bài học", Icon: BookOpen }, { id: "academy" as PageId, label: "Science Academy", detail: "3 thử thách", Icon: GraduationCap }] },
  { title: "NGHIÊN CỨU & AI", tone: "violet", items: [{ id: "research" as PageId, label: "Research Studio", detail: undefined, Icon: ChartNoAxesCombined }, { id: "vision" as PageId, label: "AI Vision Lab", detail: undefined, Icon: ScanEye }, { id: "assistant" as PageId, label: "AI Science Assistant", detail: undefined, Icon: Sparkles }] },
];

export default function Sidebar({ active, onNavigate, collapsed, onToggle }: { active: PageId; onNavigate: (id: PageId) => void; collapsed: boolean; onToggle: () => void }) {
  return <aside className={`sidebar reference-sidebar ${collapsed ? "collapsed" : ""}`}>
    {!collapsed && <div className="sidebar-program"><div className="sidebar-program-title"><span className="status-dot"/> CHƯƠNG TRÌNH KHOA HỌC THPT 2026</div><button className="program-entry" onClick={() => onNavigate("curriculum")}><BookOpen size={15}/><span>Thư viện kiến thức</span><b>26</b></button></div>}
    <button className="collapse-btn" onClick={onToggle} title={collapsed ? "Mở rộng menu" : "Thu gọn menu"} aria-label={collapsed ? "Mở rộng menu" : "Thu gọn menu"}><ChevronLeft size={16}/></button>
    <nav aria-label="Điều hướng V-Lab">
      {groups.map(group => <div className={`nav-group tone-${group.tone}`} key={group.title}>
        {!collapsed && <div className="nav-heading">{group.title}</div>}
        {group.items.map(({ id, label, detail, Icon }) => <button key={id} className={`nav-item ${active === id ? "active" : ""}`} onClick={() => onNavigate(id)} title={collapsed ? label : undefined} aria-current={active === id ? "page" : undefined}>
          <Icon size={17}/>{!collapsed && <span className="nav-label">{label}{detail && <small>{detail}</small>}</span>}{!collapsed && active === id && <i/>}
        </button>)}
      </div>)}
    </nav>
    {!collapsed && <div className="sidebar-bottom"><div className="reference-sidebar-note"><span>✦</span><div><b>Học qua khám phá</b><small>Thí nghiệm · dữ liệu · bài học</small></div></div><div className="sidebar-version"><span className="online-dot"/> V-LAB AI HUB <b>2026</b></div></div>}
  </aside>;
}
