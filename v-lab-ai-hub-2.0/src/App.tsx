import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Overview from "./pages/Overview";
import { PhysicsLab, ChemistryLab } from "./pages/LabPages";
import AcademyPage from "./pages/AcademyPage";
import { AssistantPage, CurriculumPage, ResearchPage, VisionPage } from "./pages/PlaceholderPages";
import type { PageId } from "./types";

export default function App() {
 const [page,setPage]=useState<PageId>("overview");
 const [collapsed,setCollapsed]=useState(false);
 const renderPage=()=>{
  switch(page){
   case "overview": return <Overview onNavigate={setPage}/>;
   case "physics": return <PhysicsLab/>;
   case "chemistry": return <ChemistryLab/>;
   case "curriculum": return <CurriculumPage onNavigate={setPage}/>;
   case "research": return <ResearchPage/>;
   case "vision": return <VisionPage/>;
   case "assistant": return <AssistantPage/>;
   case "academy": return <AcademyPage onNavigate={setPage}/>;
  }
 };
 return <div className="app-shell"><Sidebar active={page} onNavigate={setPage} collapsed={collapsed} onToggle={()=>setCollapsed(!collapsed)}/><main className="main-area"><Topbar page={page} onNavigate={setPage}/>{renderPage()}<footer className="app-footer"><span>V-LAB AI HUB 2.0</span><span>EXPLORE · EXPERIMENT · ANALYZE · DISCOVER</span><span>LOCAL WORKSPACE</span></footer></main></div>;
}
