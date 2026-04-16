import { useState } from "react";
import { Link } from "react-router-dom";

export default function UserTable({ data }: any) {
  const [selected, setSelected] = useState<number[]>([]);

  return (
    <table className="w-full border">

      <thead>
        <tr>
          <th>Select</th>
          <th>Email</th>
          <th>Status</th>
          <th>Plan</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((u: any) => (
          <tr key={u.id}>
            <td>
              <input
                type="checkbox"
                onChange={() =>
                  setSelected((prev) =>
                    prev.includes(u.id)
                      ? prev.filter((x) => x !== u.id)
                      : [...prev, u.id]
                  )
                }
              />
            </td>

            <td>{u.email}</td>
            <td>{u.status}</td>
            <td>{u.plan}</td>

            <td>
              <Link to={`/admin/users/${u.id}`}>View</Link>
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}