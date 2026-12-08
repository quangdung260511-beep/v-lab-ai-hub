import { ArrowUpRight, Atom, Beaker, BookOpen, ChartNoAxesCombined, Clock3, FlaskConical, Play, ScanEye, Sparkles, Target } from "lucide-react";
import StatCard from "../components/StatCard";

export default function Overview({onNavigate}:{onNavigate:(id:any)=>void}) {
 const actions = [
  {title:"Mô phỏng rơi tự do",desc:"Khảo sát mối liên hệ giữa quãng đường và thời gian",tag:"VẬT LÍ · CƠ HỌC",icon:Atom,page:"physics",color:"cyan"},
  {title:"Chuẩn độ acid – base",desc:"Theo dõi đường cong pH theo thể tích dung dịch",tag:"HÓA HỌC · DUNG DỊCH",icon:Beaker,page:"chemistry",color:"green"},
  {title:"Phân tích dữ liệu",desc:"Tạo bảng số liệu, đồ thị và đánh giá sai số",tag:"RESEARCH STUDIO",icon:ChartNoAxesCombined,page:"research",color:"violet"}
 ];
 return <div className="page-content">
  <section className="welcome-banner">
   <div className="welcome-copy"><div className="eyebrow"><span className="pulse"/> SCIENCE WORKSPACE / 2026</div><h1>Khám phá khoa học<br/><em>bắt đầu từ đây.</em></h1><p>Một không gian để học, thực nghiệm, phân tích và biến câu hỏi thành khám phá.</p><div className="welcome-actions"><button className="primary-btn" onClick={()=>onNavigate("physics")}><Play size={15} fill="currentColor"/> Bắt đầu thí nghiệm</button><button className="ghost-btn" onClick={()=>onNavigate("curriculum")}>Khám phá thư viện <ArrowUpRight size={15}/></button></div></div>
   <div className="orbit-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><Atom size={60} strokeWidth={1.1}/></div><span className="orbit-label label-a">PHYSICS</span><span className="orbit-label label-b">CHEMISTRY</span><span className="orbit-label label-c">AI / DATA</span><i className="orbit-dot dot-a"/><i className="orbit-dot dot-b"/><i className="orbit-dot dot-c"/></div>
   <div className="banner-glow"/>
  </section>
  <div className="section-heading"><div><div className="eyebrow muted">YOUR WORKSPACE</div><h2>Tổng quan hoạt động</h2></div><span className="subtle-note"><span className="live-dot"/> Dữ liệu demo / chưa đồng bộ tài khoản</span></div>
  <div className="stats-grid">
   <StatCard label="Thí nghiệm đã thực hiện" value="08" detail="Dữ liệu minh họa" icon="⚗" tone="cyan"/>
   <StatCard label="Bài học đã hoàn thành" value="12" detail="Dữ liệu minh họa" icon="▤" tone="green"/>
   <StatCard label="Thời gian khám phá" value="04.5h" detail="Dữ liệu minh họa" icon="◷" tone="violet"/>
   <StatCard label="Điểm khám phá" value="320 XP" detail="Chưa tính xếp hạng" icon="✦" tone="amber"/>
  </div>
  <div className="content-grid">
   <section className="panel main-panel"><div className="panel-head"><div><div className="eyebrow muted">QUICK ACCESS</div><h3>Tiếp tục khám phá</h3></div><button className="text-btn" onClick={()=>onNavigate("physics")}>Tất cả phòng lab <ArrowUpRight size={14}/></button></div>
    <div className="action-list">{actions.map((a,i)=><button className="action-row" key={a.title} onClick={()=>onNavigate(a.page as any)}><div className={`action-icon ${a.color}`}><a.icon size={20}/></div><div className="action-copy"><span>{a.tag}</span><b>{a.title}</b><small>{a.desc}</small></div><div className="action-arrow"><ArrowUpRight size={17}/></div></button>)}</div>
   </section>
   <section className="panel side-panel"><div className="panel-head"><div><div className="eyebrow muted">DISCOVERY PATH</div><h3>Lộ trình khám phá</h3></div><Target size={18} className="dim-icon"/></div><div className="path-progress"><div className="path-ring">01<span>/04</span></div><div><b>Nền tảng khoa học</b><small>Giai đoạn xây dựng workspace</small></div></div><div className="progress-line"><i/></div><div className="path-steps"><div className="step done"><i/>Khám phá phòng thí nghiệm <small>Đang phát triển</small></div><div className="step"><i/>Thu thập dữ liệu <small>Sắp ra mắt</small></div><div className="step"><i/>Phân tích với AI <small>Sắp ra mắt</small></div><div className="step"><i/>Công bố kết quả <small>Sắp ra mắt</small></div></div></section>
  </div>
  <section className="feature-strip"><div className="feature-icon"><Sparkles size={20}/></div><div><b>V-Lab 2.0 đang được tái thiết kế</b><p>Các số liệu trên dashboard hiện là dữ liệu minh họa. Tài khoản, đồng bộ đám mây và AI backend sẽ được triển khai ở các giai đoạn tiếp theo.</p></div><span className="feature-status">FOUNDATION BUILD</span></section>
 </div>
}
