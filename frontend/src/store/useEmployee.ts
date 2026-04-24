import { create } from "zustand";

export type Employee = {
  id: string;
  firstName: string;
  lastName: string;
};

type Store = {
  employees: Employee[];
  selectedEmployeeId: string;
  setEmployees: (e: Employee[]) => void;
  setSelectedEmployeeId: (id: string) => void;
};

export const useEmployeeStore = create<Store>((set) => ({
  employees: [],
  selectedEmployeeId: "",
  setEmployees: (employees) => set({ employees }),
  setSelectedEmployeeId: (id) => set({ selectedEmployeeId: id }),
}));