import { useEffect, useState } from "react";
import { ArrowUpRight, Atom, Beaker, ChartNoAxesCombined, Play, Sparkles, Target } from "lucide-react";
import StatCard from "../components/StatCard";
import { readActivity, type ActivityRecord } from "../lib/activity";
import type { PageId } from "../types";

export default function Overview({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const [activity, setActivity] = useState<ActivityRecord[]>([]);
  useEffect(() => {
    const refresh = () => setActivity(readActivity());
    refresh(); window.addEventListener("v-lab-activity-change", refresh);
    return () => window.removeEventListener("v-lab-activity-change", refresh);
  }, []);
  const physicsCount = activity.filter((item) => item.kind === "physics").length;
  const chemistryCount = activity.filter((item) => item.kind === "chemistry").length;
  const actions: { title: string; desc: string; tag: string; icon: typeof Atom; page: PageId; color: string }[] = [
    { title: "Mô phỏng rơi tự do", desc: "Điều chỉnh độ cao, trọng trường và quan sát chuyển động", tag: "VẬT LÍ · CƠ HỌC", icon: Atom, page: "physics", color: "cyan" },
    { title: "Chuẩn độ acid – base", desc: "Khảo sát pH và xác định điểm tương đương", tag: "HÓA HỌC · DUNG DỊCH", icon: Beaker, page: "chemistry", color: "green" },
    { title: "Phân tích dữ liệu", desc: "Nhập CSV, vẽ đồ thị và tính hồi quy tuyến tính", tag: "RESEARCH STUDIO", icon: ChartNoAxesCombined, page: "research", color: "violet" },
  ];
  return <div className="page-content">
    <section className="welcome-banner"><div className="welcome-copy"><div className="eyebrow"><span className="pulse"/> PHÒNG KHÁM PHÁ KHOA HỌC</div><h1>Đặt câu hỏi.<br/><em>Thử nghiệm và tìm hiểu.</em></h1><p>Mô phỏng khoa học, ghi lại số liệu và khám phá mối liên hệ giữa các đại lượng ngay trên trình duyệt.</p><div className="welcome-actions"><button className="primary-btn" onClick={() => onNavigate("physics")}><Play size={15} fill="currentColor"/> Bắt đầu thí nghiệm</button><button className="ghost-btn" onClick={() => onNavigate("curriculum")}>Mở thư viện kiến thức <ArrowUpRight size={15}/></button></div></div><div className="orbit-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><Atom size={60} strokeWidth={1.1}/></div><span className="orbit-label label-a">PHYSICS</span><span className="orbit-label label-b">CHEMISTRY</span><span className="orbit-label label-c">DATA</span><i className="orbit-dot dot-a"/><i className="orbit-dot dot-b"/><i className="orbit-dot dot-c"/></div><div className="banner-glow"/></section>
    <div className="section-heading"><div><div className="eyebrow muted">TỔNG QUAN CỦA BẠN</div><h2>Hoạt động trên thiết bị này</h2></div><span className="subtle-note"><span className="live-dot"/> Dữ liệu lưu cục bộ trong trình duyệt</span></div>
    <div className="stats-grid"><StatCard label="Phiên mô phỏng đã lưu" value={String(activity.length).padStart(2, "0")} detail="Trên thiết bị hiện tại" icon="▤" tone="cyan"/><StatCard label="Phiên Vật lí" value={String(physicsCount).padStart(2, "0")} detail="Mô hình rơi tự do" icon="⚛" tone="green"/><StatCard label="Phiên Hóa học" value={String(chemistryCount).padStart(2, "0")} detail="Chuẩn độ acid – base" icon="⚗" tone="violet"/><StatCard label="Phòng lab khả dụng" value="02" detail="Mô phỏng chạy trên trình duyệt" icon="✦" tone="amber"/></div>
    <div className="content-grid"><section className="panel main-panel"><div className="panel-head"><div><div className="eyebrow muted">BẮT ĐẦU NHANH</div><h3>Chọn một hoạt động</h3></div><button className="text-btn" onClick={() => onNavigate("research")}>Mở Research Studio <ArrowUpRight size={14}/></button></div><div className="action-list">{actions.map((action) => <button className="action-row" key={action.title} onClick={() => onNavigate(action.page)}><div className={`action-icon ${action.color}`}><action.icon size={20}/></div><div className="action-copy"><span>{action.tag}</span><b>{action.title}</b><small>{action.desc}</small></div><div className="action-arrow"><ArrowUpRight size={17}/></div></button>)}</div></section>
      <section className="panel side-panel"><div className="panel-head"><div><div className="eyebrow muted">PHIÊN GẦN ĐÂY</div><h3>Thí nghiệm đã lưu</h3></div><Target size={18} className="dim-icon"/></div>{activity.length ? <div className="recent-list">{activity.slice(0, 4).map((item) => <div className="recent-item" key={item.id}><span className={`recent-icon ${item.kind}`}>{item.kind === "physics" ? <Atom size={15}/> : <Beaker size={15}/>}</span><div><b>{item.title}</b><small>{new Date(item.createdAt).toLocaleString("vi-VN", { dateStyle: "medium", timeStyle: "short" })}</small></div><span className="recent-value">{item.kind === "physics" ? `${item.values.heightM} m` : `pH ${item.values.pH}`}</span></div>)}</div> : <div className="activity-empty"><Sparkles size={21}/><b>Chưa có phiên nào được lưu</b><p>Chạy một mô phỏng rồi bấm “Lưu phiên” để xem lại ở đây.</p></div>}<p className="local-note">Phiên được lưu trên trình duyệt này, chưa đồng bộ giữa các thiết bị.</p></section></div>
    <section className="feature-strip"><div className="feature-icon"><Sparkles size={20}/></div><div><b>AI Vision và trợ lý AI cần dịch vụ backend</b><p>Các công cụ này chưa phân tích video hay gửi câu hỏi tới mô hình AI. Website hiện không lưu API key hoặc gửi dữ liệu của bạn lên máy chủ.</p></div><span className="feature-status">TRẠNG THÁI MINH BẠCH</span></section>
  </div>;
}
