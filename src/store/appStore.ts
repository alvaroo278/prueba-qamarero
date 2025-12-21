import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PaymentMethod, Comensal, ItemAssignment } from "@/types/order";

interface AppState {
  // Estado de la aplicación
  selectedMethod: PaymentMethod | null;
  people: Comensal[];
  assignments: ItemAssignment[];
  numberOfPeople: number;
  paidStatus: Record<string, boolean>; // Track payment status by person ID or index

  // Acciones
  setSelectedMethod: (method: PaymentMethod) => void;
  setPeople: (people: Comensal[]) => void;
  setAssignments: (assignments: ItemAssignment[]) => void;
  setPeopleAndAssignments: (
    people: Comensal[],
    assignments: ItemAssignment[]
  ) => void;
  setNumberOfPeople: (numberOfPeople: number) => void;
  togglePaidStatus: (personId: string) => void;
  markAllAsPaid: (personIds: string[]) => void;
  unmarkAllAsPaid: (personIds: string[]) => void;
  clearPaidStatus: () => void;

  // Reset
  reset: () => void;
}

const initialState = {
  selectedMethod: null,
  people: [],
  assignments: [],
  numberOfPeople: 0,
  paidStatus: {},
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

      togglePaidStatus: (personId) =>
        set((state) => ({
          paidStatus: {
            ...state.paidStatus,
            [personId]: !state.paidStatus[personId],
          },
        })),

      markAllAsPaid: (personIds) =>
        set((state) => {
          const newPaidStatus = { ...state.paidStatus };
          personIds.forEach((id) => {
            newPaidStatus[id] = true;
          });
          return { paidStatus: newPaidStatus };
        }),

      unmarkAllAsPaid: (personIds) =>
        set((state) => {
          const newPaidStatus = { ...state.paidStatus };
          personIds.forEach((id) => {
            newPaidStatus[id] = false;
          });
          return { paidStatus: newPaidStatus };
        }),

      clearPaidStatus: () => set({ paidStatus: {} }),

      reset: () => set(initialState),
    }),
    {
      name: "qamarero-app-state",
    }
  )
);
