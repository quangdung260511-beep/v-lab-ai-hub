import { Bell, Command, Search, Sun, ChevronRight } from "lucide-react";
import type { PageId } from "../types";

const titles: Record<PageId,string> = {overview:"Tổng quan",physics:"Phòng thí nghiệm Vật lí",chemistry:"Phòng thí nghiệm Hóa học",curriculum:"Thư viện kiến thức",research:"Research Studio",vision:"AI Vision Lab",assistant:"AI Science Assistant",academy:"Science Academy"};

export default function Topbar({page}:{page:PageId}) {
  return <header className="topbar">
    <div className="breadcrumbs"><span>V-LAB</span><ChevronRight size={14}/><b>{titles[page]}</b></div>
    <div className="top-actions">
      <button className="search-pill"><Search size={15}/><span>Tìm kiếm thí nghiệm...</span><kbd><Command size={11}/> K</kbd></button>
      <button className="icon-btn" title="Thông báo"><Bell size={17}/></button>
      <button className="icon-btn" title="Giao diện"><Sun size={17}/></button>
      <div className="top-avatar">D</div>
    </div>
  </header>
}
