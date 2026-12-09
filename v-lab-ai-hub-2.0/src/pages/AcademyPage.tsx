import { useMemo, useState, type ReactNode } from "react";
import { Beaker, RotateCcw, Sparkles, Target, Trophy, Zap } from "lucide-react";

type MissionId = "trajectory" | "titration" | "resonance";
type Progress = { xp: number; stars: Record<MissionId, number> };
const progressKey = "v-lab-academy-progress-v1";
const defaultProgress: Progress = { xp: 0, stars: { trajectory: 0, titration: 0, resonance: 0 } };
const missionNames: Record<MissionId, string> = { trajectory: "Xạ thủ Parabol", titration: "Thám tử chuẩn độ", resonance: "Thợ săn cộng hưởng" };
function readProgress(): Progress {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(progressKey) ?? "null");
    if (!raw || typeof raw !== "object") return defaultProgress;
    const value = raw as Partial<Progress>;
    return { xp: Number.isFinite(value.xp) ? Math.max(0, value.xp!) : 0, stars: { ...defaultProgress.stars, ...(value.stars ?? {}) } };
  } catch { return defaultProgress; }
}

export default function AcademyPage({ onNavigate }: { onNavigate: (page: "physics" | "chemistry" | "curriculum") => void }) {
  const [mission, setMission] = useState<MissionId>("trajectory");
  const [progress, setProgress] = useState<Progress>(readProgress);
  const stars = Object.values(progress.stars).reduce((sum, value) => sum + value, 0);
  const complete = (id: MissionId, earned: number) => {
    setProgress((current) => {
      const previous = current.stars[id] ?? 0;
      const next = { ...current, xp: current.xp + Math.max(0, earned - previous) * 20, stars: { ...current.stars, [id]: Math.max(previous, earned) } };
      try { localStorage.setItem(progressKey, JSON.stringify(next)); } catch { /* Progress remains available for this session. */ }
      return next;
    });
  };
  const resetProgress = () => {
    setProgress(defaultProgress);
    try { localStorage.removeItem(progressKey); } catch { /* Storage may be unavailable. */ }
  };
  return <div className="page-content academy-page">
    <div className="page-title-row"><div><div className="eyebrow muted">LEARNING / SCIENCE ACADEMY</div><h1>Science Academy</h1><p>Thử thách mô phỏng ngắn để luyện tư duy, kiểm tra dự đoán và theo dõi tiến độ ngay trên thiết bị.</p></div><div className="academy-title-icon"><Sparkles size={23}/></div></div>
    <section className="academy-scoreboard"><div><span>ĐIỂM KINH NGHIỆM</span><b>{progress.xp} <small>XP</small></b><small>Mỗi mốc sao mới cộng 20 XP</small></div><div><span>SAO ĐÃ ĐẠT</span><b>{stars}<small>/9 ★</small></b><small>Giữ thành tích cao nhất mỗi nhiệm vụ</small></div><div className="academy-rank"><Trophy size={19}/><div><span>HẠNG HIỆN TẠI</span><b>{stars >= 8 ? "Nhà khoa học xuất sắc" : stars >= 4 ? "Nhà nghiên cứu trẻ" : stars ? "Nhà khám phá" : "Bắt đầu hành trình"}</b></div><button className="text-btn" onClick={resetProgress} disabled={!progress.xp}>Đặt lại</button></div></section>
    <nav className="academy-missions" aria-label="Chọn thử thách">{(["trajectory", "titration", "resonance"] as MissionId[]).map((id, index) => <button key={id} className={`academy-mission-tab ${mission === id ? "active" : ""}`} onClick={() => setMission(id)}><span>NHIỆM VỤ 0{index + 1}</span><b>{missionNames[id]}</b><i>{"★".repeat(progress.stars[id])}{"☆".repeat(3 - progress.stars[id])}</i></button>)}</nav>
    {mission === "trajectory" ? <TrajectoryMission onComplete={(score) => complete("trajectory", score)}/> : mission === "titration" ? <TitrationMission onComplete={(score) => complete("titration", score)}/> : <ResonanceMission onComplete={(score) => complete("resonance", score)}/>}
    <section className="academy-next"><div><div className="eyebrow muted">HỌC TIẾP TỪ THỬ THÁCH</div><p>Mở bài học để ôn khái niệm hoặc sang phòng lab thay đổi thông số và xuất dữ liệu.</p></div><button className="outline-btn" onClick={() => onNavigate("curriculum")}>Thư viện kiến thức</button><button className="outline-btn" onClick={() => onNavigate(mission === "titration" ? "chemistry" : "physics")}>Mở phòng thí nghiệm</button></section>
    <p className="academy-local-note">Điểm và sao được lưu trên trình duyệt của thiết bị này; chưa đồng bộ giữa các thiết bị.</p>
  </div>;
}

function MissionLayout({ title, badge, children, visualization }: { title: string; badge: string; children: ReactNode; visualization: ReactNode }) {
  return <section className="academy-workspace"><div className="panel academy-stage"><div className="panel-head"><div><div className="eyebrow muted">KHU VỰC MÔ PHỎNG</div><h2>{title}</h2></div><span className="academy-badge">{badge}</span></div>{visualization}</div><div className="panel academy-controls">{children}</div></section>;
}
function MissionPrompt({ children }: { children: ReactNode }) { return <div className="academy-prompt">{children}</div>; }
function Stars({ value }: { value: number }) { return <span className="academy-earned-stars" aria-label={`Đạt ${value} trên 3 sao`}>{"★".repeat(value)}{"☆".repeat(3 - value)}</span>; }

function TrajectoryMission({ onComplete }: { onComplete: (score: number) => void }) {
  const [speed, setSpeed] = useState(26); const [angle, setAngle] = useState(45); const [target, setTarget] = useState(65); const [result, setResult] = useState(""); const g = 9.81;
  const range = speed * speed * Math.sin(2 * angle * Math.PI / 180) / g;
  const displayMax = Math.max(100, Math.ceil(Math.max(range, target) / 25) * 25);
  const displayHeight = Math.max(45, Math.ceil((speed * speed * Math.sin(angle * Math.PI / 180) ** 2 / (2 * g)) / 5) * 5);
  const path = useMemo(() => Array.from({ length: 51 }, (_, i) => {
    const t = (range / speed / Math.max(.01, Math.cos(angle * Math.PI / 180))) * i / 50;
    const x = speed * Math.cos(angle * Math.PI / 180) * t; const y = speed * Math.sin(angle * Math.PI / 180) * t - .5 * g * t * t;
    return `${12 + (x / displayMax) * 510},${248 - (Math.max(0, y) / displayHeight) * 218}`;
  }).join(" "), [range, speed, angle, displayMax, displayHeight]);
  const fire = () => { const error = Math.abs(range - target); const score = error < 1.5 ? 3 : error < 5 ? 2 : error < 12 ? 1 : 0; onComplete(score); setResult(`Tầm xa dự đoán ${range.toFixed(1)} m, lệch ${error.toFixed(1)} m so với bia. ${score ? `Bạn đạt ${score} sao!` : "Chưa trúng bia, hãy điều chỉnh góc hoặc vận tốc."}`); };
  return <MissionLayout title="Xạ thủ Parabol" badge="VẬT LÍ · LỚP 10" visualization={<div className="trajectory-canvas"><svg viewBox="0 0 540 280" role="img" aria-label={`Quỹ đạo ném xiên, tầm xa ${range.toFixed(1)} mét`}><defs><linearGradient id="traj-line" x1="0" x2="1"><stop stopColor="#38bdf8"/><stop offset="1" stopColor="#fbbf24"/></linearGradient></defs><path d="M12 248 H528" stroke="#365169" strokeWidth="2"/><path d="M12 195 H528 M12 140 H528 M12 85 H528 M12 30 H528" stroke="#1f3448" strokeDasharray="4 7"/><line x1={12 + target / displayMax * 510} x2={12 + target / displayMax * 510} y1="215" y2="248" stroke="#fb7185" strokeWidth="3"/><circle cx={12 + target / displayMax * 510} cy="215" r="8" fill="#fb7185"/><polyline points={path} fill="none" stroke="url(#traj-line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="248" r="6" fill="#67e8f9"/><text x="18" y="270" fill="#8da4b8" fontSize="11">0 m</text><text x="475" y="270" fill="#8da4b8" fontSize="11">{displayMax} m</text><text x={Math.min(465, 12 + target / displayMax * 510 - 20)} y="207" fill="#fda4af" fontSize="11">BIA {target} m</text></svg><div className="academy-readout"><span>Tầm xa mô phỏng</span><b>{range.toFixed(1)} m</b></div></div>}>
    <MissionPrompt>Điều chỉnh vận tốc đầu và góc ném để đưa vật tới bia ở <b>{target} m</b>. Mô hình bỏ qua lực cản không khí; đạt 3 sao khi sai số dưới 1,5 m.</MissionPrompt>
    <RangeControl label="Vận tốc đầu v₀" value={speed} min={12} max={42} step={.5} unit="m/s" onChange={setSpeed}/><RangeControl label="Góc ném α" value={angle} min={15} max={75} step={1} unit="°" onChange={setAngle}/>
    <div className="academy-action-row"><button className="primary-btn" onClick={fire}><Target size={15}/> Khai hỏa</button><button className="outline-btn" onClick={() => { setTarget(Math.round(35 + Math.random() * 55)); setResult(""); }}>Đổi bia</button></div>
    {result && <div className="academy-result" role="status"><Stars value={Math.abs(range - target) < 1.5 ? 3 : Math.abs(range - target) < 5 ? 2 : Math.abs(range - target) < 12 ? 1 : 0}/><p>{result}</p></div>}
    <div className="control-note"><b>Gợi ý vật lí</b><p>Tầm xa phụ thuộc vào vận tốc ban đầu và góc phóng: R = v₀² sin(2α) / g.</p></div>
  </MissionLayout>;
}

function RangeControl({ label, value, min, max, step, unit, onChange }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (value: number) => void }) {
  const id = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return <div className="control-block"><label className="control-label" htmlFor={id}><span>{label}</span><b>{value}{unit === "°" ? "°" : ` ${unit}`}</b></label><input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))}/><div className="range-hints"><span>{min} {unit}</span><span>{max} {unit}</span></div></div>;
}

function TitrationMission({ onComplete }: { onComplete: (score: number) => void }) {
  const [unknown, setUnknown] = useState(.12); const [added, setAdded] = useState(0); const [guess, setGuess] = useState(""); const [result, setResult] = useState("");
  const acidMoles = unknown * .025; const baseMoles = .1 * added / 1000; const totalVolume = .025 + added / 1000;
  const ph = baseMoles < acidMoles ? -Math.log10((acidMoles - baseMoles) / totalVolume) : baseMoles > acidMoles ? 14 + Math.log10((baseMoles - acidMoles) / totalVolume) : 7;
  const newSample = () => { setUnknown(Number((.05 + Math.random() * .15).toFixed(3))); setAdded(0); setGuess(""); setResult(""); };
  const check = () => { const numericGuess = Number(guess); if (!(numericGuess > 0)) { setResult("Nhập nồng độ dự đoán lớn hơn 0 M trước khi kiểm tra."); return; } const error = Math.abs(numericGuess - unknown) / unknown; const score = error < .05 ? 3 : error < .15 ? 2 : error < .3 ? 1 : 0; onComplete(score); setResult(`Nồng độ mẫu là ${unknown.toFixed(3)} M. Dự đoán của bạn lệch ${(error * 100).toFixed(1)}%. ${score ? `Đạt ${score} sao!` : "Ôn lại tỉ lệ mol rồi thử bình mới nhé."}`); };
  return <MissionLayout title="Thám tử chuẩn độ" badge="HÓA HỌC · LỚP 11" visualization={<div className="titration-visual"><div className="titration-flask"><div className="flask-neck"/><div className={`flask-liquid ${ph >= 8.2 ? "pink" : ph > 6 ? "neutral" : "acid"}`} style={{ height: `${Math.min(74, 36 + added * .34)}%` }}/><span>HCl + chỉ thị</span></div><div className="titration-metrics"><div><span>NaOH đã nhỏ</span><b>{added.toFixed(1)} mL</b></div><div><span>pH hiện tại</span><b>{Number.isFinite(ph) ? ph.toFixed(2) : "—"}</b></div><div><span>Điểm tương đương</span><b>{(acidMoles / .1 * 1000).toFixed(1)} mL</b></div></div><div className="titration-indicator"><i style={{ width: `${Math.min(100, added / (acidMoles / .1 * 1000) * 100)}%` }}/></div></div>}>
    <MissionPrompt>Mẫu có <b>25,0 mL HCl</b> chưa biết nồng độ. Nhỏ NaOH 0,10 M đến vùng đổi màu, sau đó tính nồng độ acid bằng tỉ lệ mol.</MissionPrompt>
    <div className="titration-add-buttons"><button className="outline-btn" onClick={() => setAdded((v) => v + 5)}>+ 5 mL</button><button className="outline-btn" onClick={() => setAdded((v) => v + 1)}>+ 1 mL</button><button className="outline-btn" onClick={() => setAdded((v) => v + .2)}>+ 0,2 mL</button><button className="text-btn" onClick={newSample}><RotateCcw size={13}/> Bình mới</button></div>
    <label className="field-label">Nồng độ HCl em dự đoán (mol/L)<input type="number" min="0.001" max="1" step="0.001" placeholder="Ví dụ: 0,120" value={guess} onChange={(event) => setGuess(event.target.value)}/></label><button className="primary-btn full" onClick={check}><Beaker size={15}/> Kiểm tra dự đoán</button>
    {result && <div className="academy-result" role="status"><Stars value={result.includes("Đạt 3") ? 3 : result.includes("Đạt 2") ? 2 : result.includes("Đạt 1") ? 1 : 0}/><p>{result}</p></div>}
    <div className="control-note"><b>Quan hệ tại điểm tương đương</b><p>HCl + NaOH → NaCl + H₂O. Với phản ứng tỉ lệ 1:1: CₐVₐ = CᵦVᵦ. Giá trị pH là mô hình gần đúng cho acid/base mạnh.</p></div>
  </MissionLayout>;
}

function ResonanceMission({ onComplete }: { onComplete: (score: number) => void }) {
  const [natural, setNatural] = useState(3.65); const [frequency, setFrequency] = useState(2); const [result, setResult] = useState(""); const damping = .22;
  const amplitude = (w: number) => 1 / Math.sqrt((natural * natural - w * w) ** 2 + (2 * damping * w) ** 2);
  const current = amplitude(frequency); const peak = amplitude(Math.sqrt(Math.max(0, natural * natural - 2 * damping * damping)));
  const curve = useMemo(() => Array.from({ length: 81 }, (_, i) => { const w = 1.2 + 4.8 * i / 80; return `${18 + i * 6.3},${236 - amplitude(w) / peak * 190}`; }).join(" "), [natural]);
  const check = () => { const error = Math.abs(frequency - natural) / natural; const score = error < .05 ? 3 : error < .12 ? 2 : error < .22 ? 1 : 0; onComplete(score); setResult(`Tần số riêng ẩn xấp xỉ ${natural.toFixed(2)} rad/s. Bạn chọn ${frequency.toFixed(2)} rad/s. ${score ? `Đạt ${score} sao!` : "Hãy tìm vị trí đỉnh biên độ rồi thử lại."}`); };
  return <MissionLayout title="Thợ săn cộng hưởng" badge="VẬT LÍ · LỚP 11" visualization={<div className="resonance-visual"><svg viewBox="0 0 540 270" role="img" aria-label="Đồ thị biên độ theo tần số, đang đánh dấu tần số kích thích"><path d="M30 238 H520 M30 20 V238" stroke="#365169"/><path d="M30 188 H520 M30 138 H520 M30 88 H520 M30 38 H520" stroke="#1f3448" strokeDasharray="4 7"/><polyline points={curve} fill="none" stroke="#a78bfa" strokeWidth="3"/><line x1={18 + ((frequency - 1.2) / 4.8) * 504} x2={18 + ((frequency - 1.2) / 4.8) * 504} y1="25" y2="238" stroke="#fbbf24" strokeDasharray="5 5"/><circle cx={18 + ((frequency - 1.2) / 4.8) * 504} cy={236 - current / peak * 190} r="7" fill="#fbbf24"/><text x="32" y="260" fill="#8da4b8" fontSize="11">1,2 rad/s</text><text x="461" y="260" fill="#8da4b8" fontSize="11">6 rad/s</text></svg><div className="academy-readout"><span>Biên độ tương đối</span><b>{(current / peak * 100).toFixed(0)}%</b></div></div>}>
    <MissionPrompt>Tần số riêng của con lắc bị ẩn. Dò tần số lực cưỡng bức sao cho biên độ dao động tiến gần đỉnh cộng hưởng.</MissionPrompt>
    <RangeControl label="Tần số kích thích ω" value={frequency} min={1.2} max={6} step={.05} unit="rad/s" onChange={(value) => { setFrequency(value); setResult(""); }}/>
    <div className="academy-action-row"><button className="primary-btn" onClick={check}><Zap size={15}/> Chốt tần số</button><button className="outline-btn" onClick={() => { setNatural(Number((2.2 + Math.random() * 2.8).toFixed(2))); setResult(""); }}>Đề mới</button></div>
    {result && <div className="academy-result" role="status"><Stars value={result.includes("Đạt 3") ? 3 : result.includes("Đạt 2") ? 2 : result.includes("Đạt 1") ? 1 : 0}/><p>{result}</p></div>}
    <div className="control-note"><b>Gợi ý cộng hưởng</b><p>Biên độ lớn nhất khi tần số kích thích tiến gần tần số riêng; lực cản làm đỉnh cộng hưởng thấp và rộng hơn.</p></div>
  </MissionLayout>;
}
