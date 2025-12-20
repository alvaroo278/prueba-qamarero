import { useState, useEffect, useRef } from "react";
import { Person } from "@/types/order";

export function usePeopleManagement(initialPeople: Person[] = []) {
  // Asegurar que siempre haya al menos 2 personas
  const defaultPeople: Person[] = [
    { id: "1", name: "Persona 1" },
    { id: "2", name: "Persona 2" },
  ];

  const peopleToUse = initialPeople.length >= 2 ? initialPeople : defaultPeople;

  const [people, setPeople] = useState<Person[]>(peopleToUse);
  const [selectedPersonId, setSelectedPersonId] = useState<string>(
    peopleToUse[0]?.id || "1"
  );
  const prevInitialPeopleRef = useRef<string>(JSON.stringify(peopleToUse));

  // Restaurar personas cuando cambien las iniciales
  useEffect(() => {
    const peopleToUse =
      initialPeople.length >= 2 ? initialPeople : defaultPeople;
    const currentInitial = JSON.stringify(peopleToUse);
    if (currentInitial !== prevInitialPeopleRef.current) {
      prevInitialPeopleRef.current = currentInitial;
      setPeople(peopleToUse);
      // Asegurar que selectedPersonId sea válido, priorizando la primera persona
      const isValidId = peopleToUse.some((p) => p.id === selectedPersonId);
      if (!isValidId) {
        setSelectedPersonId(peopleToUse[0]?.id || "1");
      }
    }
  }, [initialPeople, selectedPersonId, defaultPeople]);

  const addPerson = () => {
    const newId = String(people.length + 1);
    const newPerson: Person = {
      id: newId,
      name: `Persona ${people.length + 1}`,
    };
    setPeople((prev) => [...prev, newPerson]);
  };

  const removePerson = (personId: string) => {
    if (people.length <= 2) return;

    setPeople((prev) => prev.filter((p) => p.id !== personId));

    if (selectedPersonId === personId) {
      setSelectedPersonId(people[0].id);
    }
  };

  return {
    people,
    selectedPersonId,
    setSelectedPersonId,
    addPerson,
    removePerson,
  };
}
