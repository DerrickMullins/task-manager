import { useState } from "react";
import { createEmployee } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

export function CreateEmployeeModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");

  if (!open) return null;

  async function handleSubmit() {
    try {
      await createEmployee({
        firstName,
        lastName,
        email,
        role,
        department,
      });

      setFirstName("");
      setLastName("");
      setEmail("");
      setRole("");
      setDepartment("");

      onCreated();
      onClose();
    } catch (err) {
      console.error("CREATE EMPLOYEE ERROR:", err);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-96 p-4 rounded space-y-3">
        <h2 className="font-semibold text-lg">
          Create Employee
        </h2>

        <input
          className="border p-2 w-full"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          placeholder="Role (e.g. Developer)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose}>
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-black text-white px-3 py-1 rounded"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}