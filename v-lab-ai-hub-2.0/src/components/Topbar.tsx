import { useEffect, useRef, useState } from "react";
import { Atom, ChevronRight, Command, Search, Sparkles } from "lucide-react";
import type { PageId } from "../types";

const pages: { id: PageId; label: string; keywords: string }[] = [
  { id: "overview", label: "Tổng quan", keywords: "dashboard home" },
  { id: "physics", label: "Phòng thí nghiệm Vật lí", keywords: "rơi tự do trọng trường cơ học" },
  { id: "chemistry", label: "Phòng thí nghiệm Hóa học", keywords: "chuẩn độ acid base pH" },
  { id: "curriculum", label: "Thư viện kiến thức", keywords: "bài học công thức lớp 10 11 12" },
  { id: "research", label: "Research Studio", keywords: "phân tích dữ liệu csv hồi quy" },
  { id: "vision", label: "AI Vision Lab", keywords: "video computer vision" },
  { id: "assistant", label: "AI Science Assistant", keywords: "trợ lý gia sư ai" },
  { id: "academy", label: "Science Academy", keywords: "lớp học học sinh" },
];
const titles: Record<PageId, string> = { overview: "Tổng quan", physics: "Phòng thí nghiệm Vật lí", chemistry: "Phòng thí nghiệm Hóa học", curriculum: "Thư viện kiến thức", research: "Research Studio", vision: "AI Vision Lab", assistant: "AI Science Assistant", academy: "Science Academy" };
const grades: Record<PageId, string> = { overview: "KHÁM PHÁ", physics: "VẬT LÍ · THPT", chemistry: "HÓA HỌC · THPT", curriculum: "THPT 2026", research: "NGHIÊN CỨU", vision: "AI VISION", assistant: "TRỢ LÝ AI", academy: "THỬ THÁCH" };
const formulas: Record<PageId, string> = { overview: "46 hoạt động · 26 bài học", physics: "s = ½gt²   •   v = gt", chemistry: "n = C × V   •   pH = −log[H⁺]", curriculum: "Vật lí   ·   Hóa học   ·   Sinh học", research: "CSV   ·   Đồ thị   ·   Hồi quy", vision: "Cần dịch vụ backend", assistant: "Cần dịch vụ backend", academy: "Thử thách khoa học · 3 nhiệm vụ" };

export default function Topbar({ page, onNavigate }: { page: PageId; onNavigate: (id: PageId) => void }) {
  const [query, setQuery] = useState(""); const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const matches = pages.filter(item => `${item.label} ${item.keywords}`.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi"))).slice(0, 5);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); input.current?.focus(); setOpen(true); } if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", shortcut); return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const select = (id: PageId) => { onNavigate(id); setQuery(""); setOpen(false); input.current?.blur(); };
  return <header className="topbar reference-topbar">
    <div className="reference-brand"><span className="reference-brand-mark"><Atom size={20}/></span><b>V-Lab <em>AI Hub</em></b><span className="brand-version">THPT 2026</span><span className="brand-separator"/><span className="grade-badge">{grades[page]}</span><ChevronRight className="crumb-chevron" size={14}/><span className="current-page-title">{titles[page]}</span></div>
    <div className="reference-top-actions"><div className="formula-chip"><span>CÔNG THỨC CỐT LÕI</span><b>{formulas[page]}</b></div>
      <div className="global-search"><label className="search-pill"><Search size={15}/><input ref={input} value={query} onFocus={() => setOpen(true)} onChange={event => { setQuery(event.target.value); setOpen(true); }} onKeyDown={event => { if (event.key === "Enter" && matches[0]) select(matches[0].id); }} placeholder="Tìm nội dung…" aria-label="Tìm module hoặc bài học"/><kbd><Command size={11}/> K</kbd></label>{open && <><button className="search-dismiss" aria-label="Đóng tìm kiếm" onClick={() => setOpen(false)}/><div className="search-results">{matches.length ? matches.map(item => <button key={item.id} onClick={() => select(item.id)}><Search size={14}/><span>{item.label}</span></button>) : <p>Không tìm thấy nội dung phù hợp.</p>}</div></>}</div>
      <button className="top-ai-button" onClick={() => onNavigate("assistant")}><Sparkles size={14}/><span>AI Phân tích</span></button>
    </div>
  </header>;
}
