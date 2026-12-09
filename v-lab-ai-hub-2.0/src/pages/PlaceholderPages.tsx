import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, FileSpreadsheet, GraduationCap, Info, Plus, ScanEye, Sparkles, Trash2, Upload, Download, type LucideIcon } from "lucide-react";
import { CartesianGrid, ComposedChart, Line, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from "recharts";
import { downloadCsv } from "../lib/activity";
import type { PageId } from "../types";
import { practicals, type Practical } from "../data/practicals";

type Reading = { id: number; x: number; y: number };
function parseCsv(text: string): Reading[] {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line) => line.trim());
  const rows = lines.map((line) => {
    const cells: string[] = []; let cell = ""; let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"' && quoted && line[i + 1] === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if ((char === "," || char === ";" || char === "\t") && !quoted) { cells.push(cell.trim()); cell = ""; }
      else cell += char;
    }
    cells.push(cell.trim());
    return cells;
  });
  return rows.flatMap((row, index) => {
    const x = Number(row[0]?.replace(",", ".")); const y = Number(row[1]?.replace(",", "."));
    return Number.isFinite(x) && Number.isFinite(y) ? [{ id: index + 1, x, y }] : [];
  });
}

export function ResearchPage() {
  const [rows, setRows] = useState<Reading[]>(() => {
    try { const saved: unknown = JSON.parse(localStorage.getItem("v-lab-research-rows-v1") ?? "[]"); return Array.isArray(saved) ? saved as Reading[] : []; }
    catch { return []; }
  });
  const [x, setX] = useState(0); const [y, setY] = useState(0);
  const [xLabel, setXLabel] = useState("Biến độc lập (x)"); const [yLabel, setYLabel] = useState("Biến phụ thuộc (y)");
  const [notice, setNotice] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { try { localStorage.setItem("v-lab-research-rows-v1", JSON.stringify(rows)); } catch { /* Storage may be disabled in private browsing. */ } }, [rows]);
  const regression = useMemo(() => {
    if (rows.length < 2) return null;
    const meanX = rows.reduce((s, p) => s + p.x, 0) / rows.length;
    const meanY = rows.reduce((s, p) => s + p.y, 0) / rows.length;
    const denominator = rows.reduce((s, p) => s + (p.x - meanX) ** 2, 0);
    if (!denominator) return null;
    const slope = rows.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / denominator;
    const intercept = meanY - slope * meanX;
    const total = rows.reduce((s, p) => s + (p.y - meanY) ** 2, 0);
    const residual = rows.reduce((s, p) => s + (p.y - (slope * p.x + intercept)) ** 2, 0);
    return { slope, intercept, r2: total ? 1 - residual / total : 1 };
  }, [rows]);
  const chartData = rows.map((row) => ({ ...row }));
  const fitData = regression && rows.length ? [Math.min(...rows.map((p) => p.x)), Math.max(...rows.map((p) => p.x))].map((value) => ({ x: value, y: regression.slope * value + regression.intercept })) : [];
  const add = () => { if (!Number.isFinite(x) || !Number.isFinite(y)) return; setRows((old) => [...old, { id: Date.now(), x, y }]); setNotice(""); };
  const importFile = async (file?: File) => { if (!file) return; const parsed = parseCsv(await file.text()); if (parsed.length) { setRows(parsed); setNotice(`Đã nhập ${parsed.length} cặp số liệu từ ${file.name}.`); } else setNotice("Không tìm thấy hai cột số liệu hợp lệ. Mỗi hàng cần có x,y."); };

  return <div className="page-content">
    <div className="page-title-row"><div><div className="eyebrow muted">RESEARCH / DATA WORKSPACE</div><h1>Research Studio</h1><p>Nhập hoặc ghi số liệu, xem đồ thị phân tán và ước lượng hồi quy tuyến tính.</p></div><div className="research-actions"><input ref={input} hidden type="file" accept=".csv,.txt,text/csv,text/plain" onChange={(e) => { void importFile(e.target.files?.[0]); e.currentTarget.value = ""; }}/><button className="outline-btn" onClick={() => input.current?.click()}><Upload size={14}/> Nhập CSV</button><button className="outline-btn" disabled={!rows.length} onClick={() => downloadCsv("v-lab-du-lieu.csv", [[xLabel, yLabel], ...rows.map((row) => [row.x, row.y])])}><Download size={14}/> Xuất CSV</button></div></div>
    <div className="research-grid"><section className="panel research-entry"><div className="panel-head"><div><div className="eyebrow muted">THIẾT LẬP BẢNG</div><h3>Biến và phép đo</h3></div><FileSpreadsheet size={19} className="dim-icon"/></div><div className="research-field-stack"><label className="field-label">Tên trục x<input value={xLabel} onChange={(e) => setXLabel(e.target.value)} maxLength={36}/></label><label className="field-label">Tên trục y<input value={yLabel} onChange={(e) => setYLabel(e.target.value)} maxLength={36}/></label></div><div className="measurement-inputs"><label className="field-label">x<input type="number" value={x} onChange={(e) => setX(Number(e.target.value))}/></label><label className="field-label">y<input type="number" value={y} onChange={(e) => setY(Number(e.target.value))}/></label></div><button className="primary-btn full" onClick={add}><Plus size={15}/> Thêm phép đo</button><div className="control-note"><b>Hồi quy bình phương tối thiểu</b><p>Đường thẳng được tính từ các điểm hiện có trong trình duyệt. Kiểm tra đơn vị và giả thiết trước khi diễn giải kết quả.</p></div>{notice && <p className="inline-notice" role="status">{notice}</p>}</section>
      <div className="research-results"><div className="metric-grid research-metrics"><div className="metric-card"><span>Số phép đo</span><b>{rows.length}</b></div><div className="metric-card"><span>Độ dốc</span><b>{regression ? regression.slope.toPrecision(4) : "—"}</b></div><div className="metric-card"><span>R²</span><b>{regression ? regression.r2.toFixed(4) : "—"}</b></div></div><section className="panel chart-panel"><div className="panel-head"><div><div className="eyebrow muted">BIỂU ĐỒ PHÂN TÁN</div><h3>{xLabel} và {yLabel}</h3></div></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><ComposedChart margin={{ top: 12, right: 22, bottom: 14, left: 8 }}><CartesianGrid stroke="#243246" strokeDasharray="3 4"/><XAxis type="number" dataKey="x" name={xLabel} stroke="#74849a" tick={{ fontSize: 11 }} label={{ value: xLabel, position: "insideBottom", offset: -8, fill: "#8da2b3", fontSize: 10 }}/><YAxis type="number" dataKey="y" name={yLabel} stroke="#74849a" tick={{ fontSize: 11 }}/><Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ background: "#101d2d", border: "1px solid #2b4057", borderRadius: 12, color: "#e5eef8" }}/><Scatter data={chartData} dataKey="y" fill="#46d6c3"/><Line data={fitData} dataKey="y" type="linear" stroke="#f5c96c" strokeWidth={2} dot={false}/></ComposedChart></ResponsiveContainer></div>{regression && <p className="formula">y = {regression.slope.toPrecision(4)}x {regression.intercept < 0 ? "−" : "+"} {Math.abs(regression.intercept).toPrecision(4)} <span>·</span> R² = {regression.r2.toFixed(4)}</p>}{!rows.length && <p className="empty-hint">Thêm phép đo hoặc nhập CSV để hiển thị dữ liệu.</p>}</section>
        <section className="panel data-table-panel"><div className="panel-head"><div><div className="eyebrow muted">BẢNG SỐ LIỆU</div><h3>Các phép đo đã nhập</h3></div><button className="text-btn" disabled={!rows.length} onClick={() => { setRows([]); setNotice("Đã xóa bảng số liệu."); }}>Xóa bảng</button></div>{rows.length ? <div className="table-scroll"><table><thead><tr><th>#</th><th>{xLabel}</th><th>{yLabel}</th><th></th></tr></thead><tbody>{rows.map((row, index) => <tr key={row.id}><td>{index + 1}</td><td>{row.x}</td><td>{row.y}</td><td><button className="row-delete" aria-label={`Xóa phép đo ${index + 1}`} onClick={() => setRows((old) => old.filter((item) => item.id !== row.id))}><Trash2 size={14}/></button></td></tr>)}</tbody></table></div> : <p className="empty-hint">Bảng đang trống. Có thể nhập tệp CSV gồm hai cột số.</p>}</section>
      </div></div><section className="panel result-note research-disclaimer"><Info size={17}/><div><b>Dữ liệu nằm trong phiên trình duyệt</b><p>Research Studio chưa đồng bộ lên tài khoản hay máy chủ. Tải CSV xuống để lưu bản sao trước khi đóng hoặc xóa dữ liệu trình duyệt.</p></div></section>
  </div>;
}

type Lesson = { id: string; grade: number; subject: "Vật lí" | "Hóa học"; title: string; description: string; concept: string; formula: string; lab: PageId };
const lessons: Lesson[] = [
  { id: "freefall", grade: 10, subject: "Vật lí", title: "Chuyển động rơi tự do", description: "Mô tả chuyển động thẳng nhanh dần đều của vật khi bỏ qua lực cản không khí.", concept: "Trong thời gian bằng nhau, độ biến thiên vận tốc bằng nhau. Chọn chiều dương hướng xuống, vật thả không vận tốc đầu có v = gt và s = ½gt².", formula: "v = gt  ·  s = ½gt²  ·  t = √(2h/g)", lab: "physics" },
  { id: "newton", grade: 10, subject: "Vật lí", title: "Các định luật Newton", description: "Liên hệ lực tổng hợp, khối lượng và gia tốc của vật.", concept: "Gia tốc cùng hướng với hợp lực, tỉ lệ thuận với độ lớn hợp lực và tỉ lệ nghịch với khối lượng.", formula: "F⃗ = m a⃗", lab: "physics" },
  { id: "energy", grade: 10, subject: "Vật lí", title: "Cơ năng và bảo toàn năng lượng", description: "Theo dõi sự chuyển hóa giữa thế năng và động năng.", concept: "Khi chỉ có lực thế tác dụng, tổng động năng và thế năng của hệ được bảo toàn.", formula: "W = Wđ + Wt = ½mv² + mgh", lab: "physics" },
  { id: "electricity", grade: 11, subject: "Vật lí", title: "Dòng điện không đổi", description: "Cường độ dòng điện, hiệu điện thế và điện trở trong mạch.", concept: "Định luật Ohm cho đoạn mạch mô tả quan hệ giữa hiệu điện thế, cường độ dòng điện và điện trở.", formula: "I = U/R", lab: "physics" },
  { id: "acid", grade: 11, subject: "Hóa học", title: "Acid – base và pH", description: "Nhận biết môi trường dung dịch và ý nghĩa của thang pH.", concept: "Ở dung dịch loãng, pH được xác định từ nồng độ ion hydronium. Giá trị pH thấp biểu thị môi trường acid hơn.", formula: "pH = −log₁₀[H₃O⁺]", lab: "chemistry" },
  { id: "titration", grade: 12, subject: "Hóa học", title: "Chuẩn độ acid – base", description: "Dùng phản ứng trung hòa để xác định nồng độ dung dịch chưa biết.", concept: "Tại điểm tương đương, lượng chất phản ứng vừa đủ theo phương trình hóa học. Với phản ứng 1:1, số mol acid bằng số mol base.", formula: "CₐVₐ = CᵦVᵦ", lab: "chemistry" },
  { id: "kinetics", grade: 10, subject: "Hóa học", title: "Tốc độ phản ứng", description: "Tìm hiểu ảnh hưởng của nồng độ, nhiệt độ và diện tích tiếp xúc.", concept: "Tốc độ phản ứng cho biết mức độ biến thiên nồng độ chất phản ứng hoặc sản phẩm theo thời gian.", formula: "v̄ = −ΔC(chất phản ứng)/Δt", lab: "chemistry" },
  { id: "redox", grade: 12, subject: "Hóa học", title: "Phản ứng oxi hóa – khử", description: "Nhận diện sự nhường và nhận electron trong phản ứng hóa học.", concept: "Quá trình oxi hóa nhường electron; quá trình khử nhận electron. Hai quá trình luôn xảy ra đồng thời.", formula: "Tổng số e nhường = tổng số e nhận", lab: "chemistry" },
];

export function CurriculumPage({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const [query, setQuery] = useState(""); const [grade, setGrade] = useState("Tất cả"); const [subject, setSubject] = useState("Tất cả"); const [selected, setSelected] = useState<Lesson | null>(null);
  const filtered = lessons.filter((lesson) => (grade === "Tất cả" || lesson.grade === Number(grade)) && (subject === "Tất cả" || lesson.subject === subject) && `${lesson.title} ${lesson.description} ${lesson.formula}`.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi")));
  const current = selected && filtered.some((lesson) => lesson.id === selected.id) ? selected : filtered[0];
  return <div className="page-content"><div className="page-title-row"><div><div className="eyebrow muted">LEARNING / KNOWLEDGE BASE</div><h1>Thư viện kiến thức</h1><p>Bài học tóm tắt theo chủ đề, có công thức và liên kết tới phòng thí nghiệm liên quan.</p></div><BookOpen size={25} className="dim-icon"/></div><div className="curriculum-filters"><input aria-label="Tìm bài học" placeholder="Tìm chủ đề hoặc công thức…" value={query} onChange={(e) => setQuery(e.target.value)}/><select aria-label="Lọc theo lớp" value={grade} onChange={(e) => setGrade(e.target.value)}><option>Tất cả</option><option value="10">Lớp 10</option><option value="11">Lớp 11</option><option value="12">Lớp 12</option></select><select aria-label="Lọc theo môn" value={subject} onChange={(e) => setSubject(e.target.value)}><option>Tất cả</option><option>Vật lí</option><option>Hóa học</option></select></div><div className="curriculum-grid"><div className="lesson-list">{filtered.map((lesson) => <button key={lesson.id} className={`lesson-card ${current?.id === lesson.id ? "selected" : ""}`} onClick={() => setSelected(lesson)}><span>{lesson.subject.toUpperCase()} · LỚP {lesson.grade}</span><b>{lesson.title}</b><small>{lesson.description}</small></button>)}{!filtered.length && <div className="panel empty-panel">Không tìm thấy bài phù hợp. Hãy đổi từ khóa hoặc bộ lọc.</div>}</div>{current && <article className="panel lesson-detail"><div className="eyebrow muted">BÀI HỌC · LỚP {current.grade} · {current.subject.toUpperCase()}</div><h2>{current.title}</h2><p>{current.description}</p><h3>Ý chính</h3><p>{current.concept}</p><div className="lesson-formula">{current.formula}</div><div className="control-note"><b>Gợi ý học tập</b><p>Thử thay đổi các điều kiện đầu vào trong mô phỏng, ghi lại kết quả và giải thích xem dữ liệu phù hợp với mô hình đến mức nào.</p></div><button className="primary-btn" onClick={() => onNavigate(current.lab)}>Mở lab {current.lab === "physics" ? "Vật lí" : "Hóa học"}</button><p className="source-note">Nội dung tóm tắt phục vụ học tập; hãy đối chiếu với sách giáo khoa và yêu cầu chương trình hiện hành.</p></article>}</div><PracticalsCatalog onNavigate={onNavigate}/></div>;
}

function PracticalsCatalog({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  const [query, setQuery] = useState(""); const [grade, setGrade] = useState("Tất cả lớp"); const [subject, setSubject] = useState("Tất cả môn"); const [selectedId, setSelectedId] = useState(practicals[0].id);
  const filtered = practicals.filter((item) => (grade === "Tất cả lớp" || item.grade === Number(grade)) && (subject === "Tất cả môn" || item.subject === subject) && `${item.title} ${item.goal} ${item.record}`.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi")));
  const current = filtered.find((item) => item.id === selectedId) ?? filtered[0];
  const counts = { physics: practicals.filter((item) => item.subject === "Vật lí").length, chemistry: practicals.filter((item) => item.subject === "Hóa học").length, biology: practicals.filter((item) => item.subject === "Sinh học").length };
  return <section className="practicals-catalog">
    <div className="section-heading"><div><div className="eyebrow muted">THỰC HÀNH · LỚP 10–12</div><h2>Thí nghiệm theo chương trình THPT</h2><p>{practicals.length} hoạt động bao quát ba môn khoa học tự nhiên · {counts.physics} Vật lí · {counts.chemistry} Hóa học · {counts.biology} Sinh học</p></div></div>
    <div className="control-note curriculum-scope"><b>Phạm vi nội dung</b><p>Danh mục bám các mạch cốt lõi của Chương trình GDPT 2018 đang triển khai đến năm 2026. Chương trình quốc gia không ấn định một danh sách thí nghiệm giống hệt cho mọi trường; bộ sách, thiết bị và kế hoạch dạy học có thể khác nhau. Thẻ “Có mô phỏng” mở phòng lab số; các bài thực hành khác gồm mục tiêu, quy trình và dữ liệu cần ghi để làm tại trường hoặc phân tích trong Research Studio.</p><div className="program-sources"><a href="https://moet.gov.vn/content/tintuc/Lists/News/Attachments/8421/chuong-trinh-tong-the-ctgdpt-2018.pdf" target="_blank" rel="noreferrer">Chương trình tổng thể · Bộ GDĐT</a><a href="https://moet.gov.vn/content/vanban/Lists/VBDH/Attachments/3491/6--mon-vat-ly--lop-10-ban-chinh-thuc-ngay-06-9-2023signed-2909869.pdf" target="_blank" rel="noreferrer">Chương trình Vật lí · Bộ GDĐT</a><a href="https://moet.gov.vn/content/vanban/Lists/VBDH/Attachments/3713/7mon-hoa-hoc-lop-11-ban-chinh-thuc-chot-ngay-392024signed.pdf" target="_blank" rel="noreferrer">Chương trình Hóa học · Bộ GDĐT</a><a href="https://moet.gov.vn/content/vanban/Lists/VBDH/Attachments/3713/8-mon-sinh-hoc-lop-11-ban-chinh-thuc-chot-ngay-30-8-2024signed.pdf" target="_blank" rel="noreferrer">Chương trình Sinh học · Bộ GDĐT</a></div></div>
    <div className="curriculum-filters"><input aria-label="Tìm thí nghiệm" placeholder="Tìm thí nghiệm, mục tiêu, đại lượng…" value={query} onChange={(e) => setQuery(e.target.value)}/><select aria-label="Lọc thí nghiệm theo lớp" value={grade} onChange={(e) => setGrade(e.target.value)}><option>Tất cả lớp</option><option value="10">Lớp 10</option><option value="11">Lớp 11</option><option value="12">Lớp 12</option></select><select aria-label="Lọc thí nghiệm theo môn" value={subject} onChange={(e) => setSubject(e.target.value)}><option>Tất cả môn</option><option>Vật lí</option><option>Hóa học</option><option>Sinh học</option></select></div>
    <div className="curriculum-grid"><div className="lesson-list practical-list">{filtered.map((item) => <PracticalCard key={item.id} item={item} selected={current?.id === item.id} onClick={() => setSelectedId(item.id)}/>)}{!filtered.length && <div className="panel empty-panel">Không tìm thấy hoạt động phù hợp.</div>}</div>{current && <PracticalDetail item={current} onNavigate={onNavigate}/>}</div>
  </section>;
}

function PracticalCard({ item, selected, onClick }: { item: Practical; selected: boolean; onClick: () => void }) {
  return <button className={`lesson-card practical-card ${selected ? "selected" : ""}`} onClick={onClick}><span>{item.subject.toUpperCase()} · LỚP {item.grade} · {item.simulated ? "CÓ MÔ PHỎNG" : "THỰC HÀNH / DỮ LIỆU"}</span><b>{item.title}</b><small>{item.goal}</small></button>;
}

function PracticalDetail({ item, onNavigate }: { item: Practical; onNavigate: (id: PageId) => void }) {
  return <article className="panel lesson-detail practical-detail"><div className="eyebrow muted">THỰC HÀNH · {item.subject.toUpperCase()} · LỚP {item.grade}</div><h2>{item.title}</h2><p>{item.goal}</p><h3>Quy trình gợi ý</h3><ol>{item.steps.map((step) => <li key={step}>{step}</li>)}</ol><h3>Ghi và phân tích</h3><p>{item.record}</p>{item.formula && <div className="lesson-formula">{item.formula}</div>}<div className="control-note"><b>{item.simulated ? "Mô phỏng có sẵn" : "Hoạt động thực nghiệm"}</b><p>{item.simulated ? "Có thể thay đổi thông số trong phòng lab để quan sát mô hình; số liệu không thay thế phép đo thật." : "Cần thiết bị/mẫu thật và sự hướng dẫn của giáo viên khi hoạt động có hóa chất, dụng cụ điện hoặc mẫu sinh học."}</p></div><button className="primary-btn" onClick={() => onNavigate(item.lab === "research" ? "research" : item.lab)}>{item.lab === "research" ? "Mở Research Studio" : `Mở phòng thí nghiệm ${item.subject}`}</button></article>;
}

function Coming({ eyebrow, title, desc, icon: Icon, features, status }: { eyebrow: string; title: string; desc: string; icon: LucideIcon; features: string[]; status: string }) {
  return <div className="page-content"><div className="page-title-row"><div><div className="eyebrow muted">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div><div className="coming-icon"><Icon size={26}/></div></div><div className="coming-hero panel"><div className="coming-orb"><Icon size={38}/></div><div className="eyebrow">{status}</div><h2>{status === "SẴN SÀNG KẾT NỐI" ? "Cần cấu hình dịch vụ an toàn." : "Module đang được phát triển."}</h2><p>{status === "SẴN SÀNG KẾT NỐI" ? "Website tĩnh không gọi mô hình AI trực tiếp và không lưu khóa API ở trình duyệt. Khi có backend được triển khai, module này sẽ kết nối qua API an toàn." : "Phần giao diện giữ nguyên trung thực với phạm vi tính năng hiện có; chưa hiển thị kết quả AI hay phân tích video giả."}</p><div className="coming-grid">{features.map((feature, i) => <div className="coming-feature" key={feature}><span>0{i + 1}</span><b>{feature}</b></div>)}</div></div></div>;
}
export function VisionPage() { return <Coming eyebrow="COMPUTER VISION / EXPERIMENT" title="AI Vision Lab" desc="Định hướng phân tích video thí nghiệm và trích xuất dữ liệu chuyển động." icon={ScanEye} status="ĐANG PHÁT TRIỂN" features={["Tải video và chọn vùng đo", "Hiệu chuẩn pixel sang mét", "Theo dõi vật thể theo khung hình", "Đồ thị vị trí, vận tốc, gia tốc"]}/>; }
export function AssistantPage() { return <Coming eyebrow="INTELLIGENCE / AI" title="AI Science Assistant" desc="Trợ lý khoa học định hướng kết nối nội dung học và phiên thí nghiệm." icon={Sparkles} status="SẴN SÀNG KẾT NỐI" features={["Gia sư Vật lí – Hóa học", "Giải thích từng bước", "Phân tích dữ liệu người học chọn", "Tạo câu hỏi ôn tập"]}/>; }
export function AcademyPage() { return <Coming eyebrow="LEARNING / COMMUNITY" title="Science Academy" desc="Không gian dự kiến cho lớp học và hành trình khám phá khoa học." icon={GraduationCap} status="ĐANG PHÁT TRIỂN" features={["Hồ sơ học sinh và lớp học", "Bài tập và nhiệm vụ thực hành", "Tiến độ học tập", "Huy hiệu và bảng thành tích"]}/>; }
