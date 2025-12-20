import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PaymentMethod, Person, ItemAssignment } from "@/types/order";

interface AppState {
  // Estado de la aplicación
  selectedMethod: PaymentMethod | null;
  people: Person[];
  assignments: ItemAssignment[];
  numberOfPeople: number;

  // Acciones
  setSelectedMethod: (method: PaymentMethod) => void;
  setPeople: (people: Person[]) => void;
  setAssignments: (assignments: ItemAssignment[]) => void;
  setPeopleAndAssignments: (
    people: Person[],
    assignments: ItemAssignment[]
  ) => void;
  setNumberOfPeople: (numberOfPeople: number) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  selectedMethod: null,
  people: [],
  assignments: [],
  numberOfPeople: 0,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialState,

      setSelectedMethod: (method) => set({ selectedMethod: method }),

      setPeople: (people) => set({ people }),

      setAssignments: (assignments) => set({ assignments }),

      setPeopleAndAssignments: (people, assignments) =>
        set({ people, assignments }),

      setNumberOfPeople: (numberOfPeople) => set({ numberOfPeople }),

      reset: () => set(initialState),
    }),
    {
      name: "qamarero-app-state",
    }
  )
);
