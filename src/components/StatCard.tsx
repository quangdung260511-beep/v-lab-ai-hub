export default function StatCard({label,value,detail,icon,tone}:{label:string;value:string;detail:string;icon:string;tone:string}) {
 return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-detail">{detail}</div></div>
}
