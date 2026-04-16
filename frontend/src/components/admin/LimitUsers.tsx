import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/api";

export default function LimitUsers() {

  const { data = [] } = useQuery({
    queryKey: ["high-usage"],
    queryFn: async () =>
      (await api.get("/admin/high-usage")).data,
  });

  return (
    <div>
      <h3>Users Near Limit</h3>

      {data.map((u: any) => (
        <div key={u.id}>
          {u.user.email} → {u.count}
        </div>
      ))}

    </div>
  );
}