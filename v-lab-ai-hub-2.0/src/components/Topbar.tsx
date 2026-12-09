import { useEffect, useRef, useState } from "react";
import { ChevronRight, Command, Search } from "lucide-react";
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

export default function Topbar({ page, onNavigate }: { page: PageId; onNavigate: (id: PageId) => void }) {
  const [query, setQuery] = useState(""); const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const matches = pages.filter((item) => `${item.label} ${item.keywords}`.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi"))).slice(0, 5);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); input.current?.focus(); setOpen(true); } if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", shortcut); return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const select = (id: PageId) => { onNavigate(id); setQuery(""); setOpen(false); input.current?.blur(); };
  return <header className="topbar"><div className="breadcrumbs"><span>V-LAB</span><ChevronRight size={14}/><b>{titles[page]}</b></div><div className="top-actions"><div className="global-search"><label className="search-pill"><Search size={15}/><input ref={input} value={query} onFocus={() => setOpen(true)} onChange={(e) => { setQuery(e.target.value); setOpen(true); }} onKeyDown={(e) => { if (e.key === "Enter" && matches[0]) select(matches[0].id); }} placeholder="Tìm module, bài học…" aria-label="Tìm module hoặc bài học"/><kbd><Command size={11}/> K</kbd></label>{open && <><button className="search-dismiss" aria-label="Đóng tìm kiếm" onClick={() => setOpen(false)}/><div className="search-results">{matches.length ? matches.map((item) => <button key={item.id} onClick={() => select(item.id)}><Search size={14}/><span>{item.label}</span></button>) : <p>Không tìm thấy nội dung phù hợp.</p>}</div></>}</div><span className="local-chip"><i/> LƯU TRÊN THIẾT BỊ</span></div></header>;
}
