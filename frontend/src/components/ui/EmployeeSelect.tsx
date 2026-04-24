import { useEffect, useState } from "react";
import { getEmployees } from "@/lib/api";

export function EmployeeSelect({
  onChange,
}: {
  onChange?: (id: string) => void;
}) {
  const [employees, setEmployees] = useState<any[]>([]);
  const [value, setValue] = useState("");

  useEffect(() => {
    getEmployees().then(setEmployees);
  }, []);

  return (
    <select
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onChange?.(e.target.value);
      }}
      className="w-[240px] border rounded-md p-2"
    >
      <option value="">Select employee</option>

      {employees.map((emp) => (
        <option key={emp.id} value={emp.id}>
          {emp.firstName} {emp.lastName}
        </option>
      ))}
    </select>
  );
}