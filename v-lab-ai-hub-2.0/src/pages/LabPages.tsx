import { useEffect, useMemo, useState } from "react";
import { Activity, Atom, Beaker, Download, FlaskConical, Pause, Play, RotateCcw, Save } from "lucide-react";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { downloadCsv, saveActivity } from "../lib/activity";

export function PhysicsLab() {
  const [height, setHeight] = useState(20);
  const [gravity, setGravity] = useState(9.81);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState("");
  const time = Math.sqrt((2 * height) / gravity);
  const velocity = gravity * time;
  const data = useMemo(() => Array.from({ length: 21 }, (_, i) => {
    const t = (time * i) / 20;
    return { t: Number(t.toFixed(2)), s: Number((0.5 * gravity * t * t).toFixed(3)) };
  }), [gravity, time]);

  useEffect(() => {
    if (!running) return;
    const start = Date.now() - elapsed * 1000;
    const timer = window.setInterval(() => {
      const next = (Date.now() - start) / 1000;
      if (next >= time) { setElapsed(time); setRunning(false); }
      else setElapsed(next);
    }, 40);
    return () => window.clearInterval(timer);
  }, [running, time]);

  const reset = () => { setRunning(false); setElapsed(0); };
  const save = () => {
    saveActivity({ kind: "physics", title: "Mô phỏng rơi tự do", values: { heightM: height, gravity, fallTimeS: Number(time.toFixed(3)), impactVelocityMs: Number(velocity.toFixed(3)) } });
    setNotice("Đã lưu phiên trên thiết bị này.");
  };

  return <div className="page-content">
    <div className="page-title-row"><div><div className="eyebrow muted">VIRTUAL LABORATORY / PHYSICS</div><h1>Rơi tự do <span className="tag-live">MÔ PHỎNG</span></h1><p>Thay đổi điều kiện ban đầu, chạy mô phỏng và lưu dữ liệu để phân tích.</p></div><button className="outline-btn" onClick={() => downloadCsv("roi-tu-do.csv", [["Thời gian (s)", "Quãng đường (m)"], ...data.map((d) => [d.t, d.s])])}><Download size={15}/> Xuất CSV</button></div>
    <div className="lab-layout"><section className="panel lab-controls"><div className="panel-head"><div><div className="eyebrow muted">THIẾT LẬP</div><h3>Thông số mô hình</h3></div><Atom size={19} className="dim-icon"/></div>
      <div className="control-block"><label className="control-label" htmlFor="height"><span>Độ cao ban đầu h</span><b>{height} m</b></label><input id="height" type="range" min="1" max="100" step="1" value={height} onChange={(e) => { setHeight(+e.target.value); reset(); }}/><div className="range-hints"><span>1 m</span><span>100 m</span></div></div>
      <div className="control-block"><label className="control-label" htmlFor="gravity"><span>Gia tốc trọng trường g</span><b>{gravity.toFixed(2)} m/s²</b></label><input id="gravity" type="range" min="1" max="25" step="0.01" value={gravity} onChange={(e) => { setGravity(+e.target.value); reset(); }}/><div className="range-hints"><span>1 m/s²</span><span>25 m/s²</span></div></div>
      <div className="control-note"><b>Mô hình lý tưởng</b><p>Vật được thả từ trạng thái nghỉ; bỏ qua lực cản không khí. Thời gian mô phỏng được rút ngắn để quan sát thuận tiện.</p></div>
      <div className="control-actions"><button className="primary-btn" onClick={() => { setNotice(""); setRunning((value) => !value); }} disabled={elapsed >= time}>{running ? <><Pause size={14}/> Tạm dừng</> : <><Play size={14}/> {elapsed > 0 ? "Tiếp tục" : "Chạy mô phỏng"}</>}</button><button className="icon-btn" onClick={reset} title="Đặt lại mô phỏng" aria-label="Đặt lại mô phỏng"><RotateCcw size={16}/></button></div>
      <button className="outline-btn full save-session" onClick={save}><Save size={14}/> Lưu phiên trên thiết bị</button>{notice && <p className="inline-notice" role="status">{notice}</p>}
    </section><div className="lab-results"><div className="metric-grid"><div className="metric-card"><span>Thời gian rơi</span><b>{time.toFixed(3)} <small>s</small></b></div><div className="metric-card"><span>Vận tốc chạm đất</span><b>{velocity.toFixed(3)} <small>m/s</small></b></div><div className="metric-card"><span>Thời gian mô phỏng</span><b>{elapsed.toFixed(2)} <small>s</small></b></div></div>
      <div className="panel simulation-panel"><div className="panel-head"><div><div className="eyebrow muted">QUAN SÁT</div><h3>Vật chuyển động</h3></div><span className="simulation-readout">{(0.5 * gravity * elapsed * elapsed).toFixed(2)} / {height} m</span></div><div className="fall-track"><div className="fall-ground"/><div className="fall-object" style={{ top: `${Math.min(92, time ? (elapsed / time) * 92 : 0)}%` }}><Atom size={17}/></div><span>h = {height} m</span><span>Mặt đất</span></div></div>
      <section className="panel chart-panel"><div className="panel-head"><div><div className="eyebrow muted">MÔ HÌNH THEO THỜI GIAN</div><h3>Quãng đường – thời gian</h3></div><span className="chart-legend"><i/> s(t)</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}><CartesianGrid stroke="#243246" strokeDasharray="3 4"/><XAxis dataKey="t" name="t (s)" unit=" s" stroke="#74849a" tick={{ fontSize: 11 }}/><YAxis name="s (m)" unit=" m" stroke="#74849a" tick={{ fontSize: 11 }}/><Tooltip contentStyle={{ background: "#101d2d", border: "1px solid #2b4057", borderRadius: 12, color: "#e5eef8" }}/><ReferenceLine x={Number(elapsed.toFixed(2))} stroke="#f5c96c" strokeDasharray="4 4"/><Line type="monotone" dataKey="s" name="Quãng đường" stroke="#46d6c3" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }}/></LineChart></ResponsiveContainer></div><p className="formula">s = ½gt² <span>·</span> v = gt <span>·</span> t = √(2h/g)</p></section>
      <section className="panel result-note"><Activity size={17}/><div><b>Kết quả từ mô hình</b><p>Dữ liệu được tính theo chuyển động thẳng biến đổi đều; không phải số đo thực nghiệm.</p></div></section>
    </div></div>
  </div>;
}

export function ChemistryLab() {
  const [acid, setAcid] = useState(0.1);
  const [volume, setVolume] = useState(0);
  const [notice, setNotice] = useState("");
  const acidVolume = 25;
  const baseConcentration = 0.1;
  const equivalence = acid * acidVolume / baseConcentration;
  const calculatePH = (added: number) => {
    const acidMoles = acid * acidVolume / 1000;
    const baseMoles = baseConcentration * added / 1000;
    const totalLiters = (acidVolume + added) / 1000;
    const excess = Math.abs(acidMoles - baseMoles);
    if (excess < 1e-12) return 7;
    if (acidMoles > baseMoles) return -Math.log10(excess / totalLiters);
    return 14 + Math.log10(excess / totalLiters);
  };
  const ph = calculatePH(volume);
  const data = useMemo(() => Array.from({ length: 101 }, (_, i) => {
    const v = i / 2;
    return { v, pH: Number(calculatePH(v).toFixed(3)) };
  }), [acid]);
  const status = Math.abs(volume - equivalence) < 0.26 ? "Điểm tương đương" : volume < equivalence ? "Acid còn dư" : "Base dư";
  const save = () => {
    saveActivity({ kind: "chemistry", title: "Chuẩn độ acid – base", values: { acidConcentrationM: acid, acidVolumeMl: acidVolume, baseConcentrationM: baseConcentration, baseAddedMl: volume, pH: Number(ph.toFixed(3)), equivalenceMl: Number(equivalence.toFixed(2)) } });
    setNotice("Đã lưu phiên trên thiết bị này.");
  };

  return <div className="page-content">
    <div className="page-title-row"><div><div className="eyebrow muted">VIRTUAL LABORATORY / CHEMISTRY</div><h1>Chuẩn độ acid – base <span className="tag-live">MÔ PHỎNG</span></h1><p>Chuẩn độ acid mạnh đơn chức bằng base mạnh đơn chức ở 25°C.</p></div><button className="outline-btn" onClick={() => downloadCsv("duong-cong-chuan-do.csv", [["Thể tích NaOH thêm (mL)", "pH"], ...data.map((d) => [d.v, d.pH])])}><Download size={15}/> Xuất CSV</button></div>
    <div className="lab-layout"><section className="panel lab-controls"><div className="panel-head"><div><div className="eyebrow muted">THIẾT LẬP DUNG DỊCH</div><h3>Thông số chuẩn độ</h3></div><FlaskConical size={19} className="dim-icon"/></div>
      <div className="control-block"><label className="control-label" htmlFor="acid"><span>Nồng độ acid Cₐ</span><b>{acid.toFixed(2)} M</b></label><input id="acid" type="range" min="0.02" max="0.2" step="0.01" value={acid} onChange={(e) => { setAcid(+e.target.value); setVolume(0); }}/><div className="range-hints"><span>0,02 M</span><span>0,20 M</span></div></div>
      <div className="control-block"><label className="control-label" htmlFor="baseVolume"><span>Thể tích NaOH thêm</span><b>{volume.toFixed(1)} mL</b></label><input id="baseVolume" type="range" min="0" max="50" step="0.5" value={volume} onChange={(e) => setVolume(+e.target.value)}/><div className="range-hints"><span>0 mL</span><span>50 mL</span></div></div>
      <div className="control-note"><b>Điều kiện mô hình</b><p>{acidVolume} mL acid; NaOH {baseConcentration.toFixed(2)} M. Mô hình dùng cân bằng số mol acid/base, bỏ qua hoạt độ ion và nhiệt độ thay đổi.</p></div>
      <div className="control-actions"><button className="outline-btn" onClick={() => { setVolume(0); setNotice(""); }}><RotateCcw size={14}/> Đặt lại</button><button className="primary-btn" onClick={save}><Save size={14}/> Lưu phiên</button></div>{notice && <p className="inline-notice" role="status">{notice}</p>}
    </section><div className="lab-results"><div className="metric-grid"><div className="metric-card"><span>pH tại thể tích hiện tại</span><b>{ph.toFixed(2)}</b></div><div className="metric-card"><span>Thể tích tương đương</span><b>{equivalence.toFixed(2)} <small>mL</small></b></div><div className="metric-card"><span>Trạng thái dung dịch</span><b className="state-text">{status}</b></div></div>
      <section className="panel chart-panel"><div className="panel-head"><div><div className="eyebrow muted">ĐƯỜNG CONG CHUẨN ĐỘ</div><h3>pH theo thể tích NaOH</h3></div><span className="chart-legend green"><i/> pH</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}><CartesianGrid stroke="#243246" strokeDasharray="3 4"/><XAxis dataKey="v" name="Thể tích" unit=" mL" stroke="#74849a" tick={{ fontSize: 11 }}/><YAxis domain={[0, 14]} name="pH" stroke="#74849a" tick={{ fontSize: 11 }}/><Tooltip contentStyle={{ background: "#101d2d", border: "1px solid #2b4057", borderRadius: 12, color: "#e5eef8" }}/><ReferenceLine x={equivalence} stroke="#f5c96c" strokeDasharray="4 4" label={{ value: "Tương đương", fill: "#f5c96c", fontSize: 10 }}/><ReferenceLine x={volume} stroke="#f49c75" strokeDasharray="3 3"/><Line type="monotone" dataKey="pH" name="pH" stroke="#75d9a7" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }}/></LineChart></ResponsiveContainer></div><p className="formula">n(H⁺) = CₐVₐ <span>·</span> n(OH⁻) = CᵦVᵦ</p></section>
      <section className="panel result-note"><Beaker size={17}/><div><b>Giới hạn hóa học của mô hình</b><p>Ở điểm tương đương, pH = 7 chỉ với acid mạnh và base mạnh ở điều kiện lý tưởng. Mô hình không đại diện cho acid yếu, dung dịch đệm hay phép đo cảm biến.</p></div></section>
    </div></div>
  </div>;
}
