
import MetricsCards from "../components/Metrics/MetricsCards";
import TopStatesBar from "../components/charts/TopStatesBar";
import RequestsLine from "../components/charts/RequestsLine";
import PlanPie from "../components/charts/PlanPie";
import ResponseArea from "../components/charts/ResponseArea";
import EndpointStacked from "../components/charts/EndpointStacked";
import Heatmap from "../components/charts/HourlyHeatmap";
import AlertBanner from "../components/alerts/AlertBanner";

export default function UserDashboard() {
  console.log("Userdashboard")
  const warning = null;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <div className="max-w-7xl mx-auto space-y-6">
    
        {/* Metrics */}
        <MetricsCards />

        {/* Top charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <RequestsLine />
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-md">
            <TopStatesBar />
          </div>
        </div>

        {/* Mid charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <PlanPie />
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-md">
            <ResponseArea />
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-md">
            <EndpointStacked />
          </div>
        </div>

        {/* Heatmap */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            Hourly Usage Intensity
          </h3>
          <Heatmap />
        </div>

        <AlertBanner message={warning || ""} />
      </div>
    </div>
  );
}