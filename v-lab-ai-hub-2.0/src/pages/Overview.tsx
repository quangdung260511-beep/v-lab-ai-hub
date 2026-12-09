import { useEffect, useState } from "react";
import { ArrowUpRight, Atom, Beaker, ChartNoAxesCombined, Play, Printer, Sparkles, Target, Trash2 } from "lucide-react";
import StatCard from "../components/StatCard";
import { deleteActivity, readActivity, type ActivityRecord } from "../lib/activity";
import type { PageId } from "../types";

const valueLabels: Record<string, string> = {
  heightM: "Độ cao", gravity: "Gia tốc trọng trường", fallTimeS: "Thời gian rơi", impactVelocityMs: "Vận tốc chạm đất",
  acidConcentrationM: "Nồng độ acid", acidVolumeMl: "Thể tích acid", baseConcentrationM: "Nồng độ NaOH", baseAddedMl: "Thể tích NaOH", pH: "pH", equivalenceMl: "Thể tích tương đương",
  initialSpeedMs: "Vận tốc đầu", launchAngleDeg: "Góc phóng", rangeM: "Tầm xa", maxHeightM: "Độ cao cực đại", massKg: "Khối lượng", springConstantNm: "Độ cứng lò xo", extensionM: "Độ dãn", oscillationPeriodS: "Chu kỳ dao động", stockConcentrationM: "Nồng độ gốc", aliquotMl: "Thể tích lấy mẫu", addedWaterMl: "Nước thêm", finalConcentrationM: "Nồng độ cuối", estimatedPH: "pH ước tính", amountMol: "Lượng chất", temperatureK: "Nhiệt độ", volumeL: "Thể tích", pressureKPa: "Áp suất",
  mass1Kg: "Khối lượng vật 1", mass2Kg: "Khối lượng vật 2", initialVelocity1Ms: "Vận tốc đầu vật 1", initialVelocity2Ms: "Vận tốc đầu vật 2", finalVelocity1Ms: "Vận tốc sau va chạm vật 1", finalVelocity2Ms: "Vận tốc sau va chạm vật 2", momentumKgMs: "Động lượng sau va chạm", lengthM: "Chiều dài con lắc", periodS: "Chu kỳ", frequencyHz: "Tần số", voltageV: "Hiệu điện thế", resistanceOhm: "Điện trở", currentA: "Cường độ dòng điện", powerW: "Công suất", initialConcentrationM: "Nồng độ ban đầu", rateConstantPerS: "Hằng số tốc độ", elapsedTimeS: "Thời gian phản ứng", concentrationM: "Nồng độ tại thời điểm t", halfLifeS: "Chu kỳ bán rã", zincIonConcentrationM: "Nồng độ Zn²⁺", copperIonConcentrationM: "Nồng độ Cu²⁺", cellPotentialV: "Suất điện động pin",
};
const valueUnits: Record<string, string> = { heightM: " m", gravity: " m/s²", fallTimeS: " s", impactVelocityMs: " m/s", acidConcentrationM: " M", acidVolumeMl: " mL", baseConcentrationM: " M", baseAddedMl: " mL", equivalenceMl: " mL", initialSpeedMs: " m/s", launchAngleDeg: "°", rangeM: " m", maxHeightM: " m", massKg: " kg", springConstantNm: " N/m", extensionM: " m", oscillationPeriodS: " s", stockConcentrationM: " M", aliquotMl: " mL", addedWaterMl: " mL", finalConcentrationM: " M", amountMol: " mol", temperatureK: " K", volumeL: " L", pressureKPa: " kPa", mass1Kg: " kg", mass2Kg: " kg", initialVelocity1Ms: " m/s", initialVelocity2Ms: " m/s", finalVelocity1Ms: " m/s", finalVelocity2Ms: " m/s", momentumKgMs: " kg·m/s", lengthM: " m", periodS: " s", frequencyHz: " Hz", voltageV: " V", resistanceOhm: " Ω", currentA: " A", powerW: " W", initialConcentrationM: " M", rateConstantPerS: " s⁻¹", elapsedTimeS: " s", concentrationM: " M", halfLifeS: " s", zincIonConcentrationM: " M", copperIonConcentrationM: " M", cellPotentialV: " V" };
function describeValues(item: ActivityRecord) {
  return Object.entries(item.values).map(([key, value]) => `${valueLabels[key] ?? key}: ${value}${valueUnits[key] ?? ""}`).join(" · ");
}
function compactResult(item: ActivityRecord) {
  if (item.values.heightM !== undefined) return `${item.values.heightM} m`;
  if (item.values.rangeM !== undefined) return `${item.values.rangeM} m`;
  if (item.values.extensionM !== undefined) return `${(Number(item.values.extensionM) * 100).toFixed(1)} cm`;
  if (item.values.pH !== undefined) return `pH ${item.values.pH}`;
  if (item.values.estimatedPH !== undefined) return `pH ${item.values.estimatedPH}`;
  if (item.values.finalConcentrationM !== undefined) return `${item.values.finalConcentrationM} M`;
  if (item.values.pressureKPa !== undefined) return `${item.values.pressureKPa} kPa`;
  return "Đã lưu";
}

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
    <div className="section-heading"><div><div className="eyebrow muted">TỔNG QUAN CỦA BẠN</div><h2>Hoạt động trên thiết bị này</h2></div><div className="overview-tools"><span className="subtle-note"><span className="live-dot"/> Dữ liệu lưu cục bộ trong trình duyệt</span><button className="outline-btn report-button" disabled={!activity.length} onClick={() => window.print()}><Printer size={14}/> In / lưu báo cáo PDF</button></div></div>
    <div className="stats-grid"><StatCard label="Phiên mô phỏng đã lưu" value={String(activity.length).padStart(2, "0")} detail="Trên thiết bị hiện tại" icon="▤" tone="cyan"/><StatCard label="Phiên Vật lí" value={String(physicsCount).padStart(2, "0")} detail="Các mô phỏng cơ học" icon="⚛" tone="green"/><StatCard label="Phiên Hóa học" value={String(chemistryCount).padStart(2, "0")} detail="Dung dịch và điện hóa" icon="⚗" tone="violet"/><StatCard label="Hoạt động tương tác" value="16" detail="11 Vật lí · 5 Hóa học" icon="✦" tone="amber"/></div>
    <div className="content-grid"><section className="panel main-panel"><div className="panel-head"><div><div className="eyebrow muted">BẮT ĐẦU NHANH</div><h3>Chọn một hoạt động</h3></div><button className="text-btn" onClick={() => onNavigate("research")}>Mở Research Studio <ArrowUpRight size={14}/></button></div><div className="action-list">{actions.map((action) => <button className="action-row" key={action.title} onClick={() => onNavigate(action.page)}><div className={`action-icon ${action.color}`}><action.icon size={20}/></div><div className="action-copy"><span>{action.tag}</span><b>{action.title}</b><small>{action.desc}</small></div><div className="action-arrow"><ArrowUpRight size={17}/></div></button>)}</div></section>
      <section className="panel side-panel"><div className="panel-head"><div><div className="eyebrow muted">NHẬT KÝ MÔ PHỎNG · {activity.length}/100</div><h3>Thí nghiệm đã lưu</h3></div><Target size={18} className="dim-icon"/></div>{activity.length ? <div className="recent-list">{activity.map((item) => <div className="recent-item" key={item.id}><span className={`recent-icon ${item.kind}`}>{item.kind === "physics" ? <Atom size={15}/> : <Beaker size={15}/>}</span><div><b>{item.title}</b><small>{new Date(item.createdAt).toLocaleString("vi-VN", { dateStyle: "medium", timeStyle: "short" })} · {describeValues(item)}</small></div><span className="recent-value">{compactResult(item)}</span><button className="row-delete" aria-label={`Xóa phiên ${item.title}`} title="Xóa phiên đã lưu" onClick={() => deleteActivity(item.id)}><Trash2 size={14}/></button></div>)}</div> : <div className="activity-empty"><Sparkles size={21}/><b>Chưa có phiên nào được lưu</b><p>Chạy một mô phỏng rồi bấm “Lưu phiên” để xem lại ở đây.</p></div>}<p className="local-note">Phiên được lưu trên trình duyệt này, chưa đồng bộ giữa các thiết bị.</p></section></div>
    <section className="feature-strip"><div className="feature-icon"><Sparkles size={20}/></div><div><b>AI Vision và trợ lý AI cần dịch vụ backend</b><p>Các công cụ này chưa phân tích video hay gửi câu hỏi tới mô hình AI. Website hiện không lưu API key hoặc gửi dữ liệu của bạn lên máy chủ.</p></div><span className="feature-status">TRẠNG THÁI MINH BẠCH</span></section>
    <section className="print-report"><p>V-LAB AI HUB 2.0 · BÁO CÁO THÍ NGHIỆM</p><h1>Nhật ký mô phỏng khoa học</h1><p>Ngày in: {new Date().toLocaleString("vi-VN")} · Lưu cục bộ trên thiết bị</p>{activity.length ? <table><thead><tr><th>Thời điểm</th><th>Mô phỏng</th><th>Thông số và kết quả</th></tr></thead><tbody>{activity.map((item) => <tr key={item.id}><td>{new Date(item.createdAt).toLocaleString("vi-VN")}</td><td>{item.title}</td><td>{describeValues(item)}</td></tr>)}</tbody></table> : <p>Chưa có phiên mô phỏng nào được lưu.</p>}<p className="print-footnote">Kết quả từ mô hình lý tưởng; không thay thế số đo thực nghiệm. Báo cáo được tạo trong trình duyệt.</p></section>
  </div>;
}
