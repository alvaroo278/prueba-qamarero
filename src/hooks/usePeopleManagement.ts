import { useState, useEffect, useRef } from "react";
import { Comensal } from "@/types/order";

export function usePeopleManagement(initialPeople: Comensal[] = []) {
  // Asegurar que siempre haya al menos 2 comensales
  const defaultPeople: Comensal[] = [
    { id: "1", name: "Comensal 1" },
    { id: "2", name: "Comensal 2" },
  ];

  const peopleToUse = initialPeople.length >= 2 ? initialPeople : defaultPeople;

  // Calcular el ID máximo existente para inicializar el contador
  const getMaxId = (people: Comensal[]) => {
    return people.reduce((max, person) => {
      const numId = parseInt(person.id, 10);
      return isNaN(numId) ? max : Math.max(max, numId);
    }, 0);
  };

  const [people, setPeople] = useState<Comensal[]>(peopleToUse);
  const [selectedPersonId, setSelectedPersonId] = useState<string>(
    peopleToUse[0]?.id || "1"
  );
  const prevInitialPeopleRef = useRef<string>(JSON.stringify(peopleToUse));

  // Contador que nunca retrocede para generar IDs únicos
  // Se inicializa con el ID más alto existente + 1
  const nextIdRef = useRef<number>(getMaxId(peopleToUse) + 1);

  // Restaurar comensales cuando cambien las iniciales
  useEffect(() => {
    const peopleToUse =
      initialPeople.length >= 2 ? initialPeople : defaultPeople;
    const currentInitial = JSON.stringify(peopleToUse);
    if (currentInitial !== prevInitialPeopleRef.current) {
      prevInitialPeopleRef.current = currentInitial;
      setPeople(peopleToUse);

      // Recalcular el nextId basándose en los nuevos datos
      nextIdRef.current = getMaxId(peopleToUse) + 1;

      // Asegurar que selectedPersonId sea válido, priorizando el primer comensal
      const isValidId = peopleToUse.some((p) => p.id === selectedPersonId);
      if (!isValidId) {
        setSelectedPersonId(peopleToUse[0]?.id || "1");
      }
    }
  }, [initialPeople, selectedPersonId, defaultPeople]);

  const addPerson = () => {
    // Usar el contador incremental que nunca retrocede
    const newId = String(nextIdRef.current);
    nextIdRef.current += 1; // Incrementar para el próximo uso

    const newPerson: Comensal = {
      id: newId,
      name: `Comensal ${newId}`,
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
