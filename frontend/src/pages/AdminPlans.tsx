import PlanActions from "../components/admin/PlanAction";
import LimitUsers from "../components/admin/LimitUsers";

export default function AdminPlans() {
  return (
    <div className="p-4 space-y-4">

      <h1>Plan Management</h1>

      <PlanActions userId={1} />
      <LimitUsers />

    </div>
  );
}