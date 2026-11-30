import WellnessCategories from "../../components/Dashboard/WellnessCategories";
import DashboardHero from "../../components/Dashboard/DashboardHero";
import ProgressDashboard from "../../components/Dashboard/ProgressDashboard";
import DashboardOverview from "../../components/Dashboard/DashboardOverview";


export default function Dashboard() {
 return (
   <main>
       <DashboardHero/>
       <WellnessCategories/>
       <ProgressDashboard/>
       <DashboardOverview/>
   </main>
 );
}
