"use client";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import CaretakerRow from "../ui/custom/caretaker-row";
import { useState } from "react";

// Datos de ejemplo
const mockCuidadores = [
  {
    id: 1,
    name: "María González",
    specialty: "Enfermería",
    experience: "5 años",
    status: "Activo",
    patients: 8,
    avatar: "https://picsum.photos/200",
  },
  {
    id: 2,
    name: "Juan Pérez",
    specialty: "Fisioterapia",
    experience: "3 años",
    status: "Activo",
    patients: 6,
    avatar: "https://picsum.photos/200?random=1",
  },
  {
    id: 3,
    name: "Ana Martínez",
    specialty: "Geriatría",
    experience: "7 años",
    status: "Activo",
    patients: 10,
    avatar: "https://picsum.photos/200?random=2",
  },
  {
    id: 4,
    name: "Carlos Rodríguez",
    specialty: "Enfermería",
    experience: "2 años",
    status: "De baja",
    patients: 0,
    avatar: "https://picsum.photos/200?random=3",
  },
  {
    id: 5,
    name: "Laura Sánchez",
    specialty: "Psicología",
    experience: "4 años",
    status: "Activo",
    patients: 12,
    avatar: "https://picsum.photos/200?random=4",
  },
  {
    id: 6,
    name: "Roberto Fernández",
    specialty: "Auxiliar",
    experience: "1 año",
    status: "Activo",
    patients: 5,
    avatar: "https://picsum.photos/200?random=5",
  },
  {
    id: 7,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "Activo",
    patients: 9,
    avatar: "https://picsum.photos/200?random=6",
  },
  {
    id: 8,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "Activo",
    patients: 9,
    avatar: "https://picsum.photos/200?random=8",
  },
  {
    id: 9,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "Activo",
    patients: 9,
    avatar: "https://picsum.photos/200?random=14",
  },
  {
    id: 10,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "Activo",
    patients: 9,
    avatar: "https://picsum.photos/200?random=6",
  },
  {
    id: 11,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "Activo",
    patients: 9,
    avatar: "https://picsum.photos/200?random=9",
  },
  {
    id: 12,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "De baja",
    patients: 9,
    avatar: "https://picsum.photos/200?random=6",
  },
  {
    id: 13,
    name: "Elena Díaz",
    specialty: "Enfermería",
    experience: "6 años",
    status: "Activo",
    patients: 9,
    avatar: "https://picsum.photos/200?random=10",
  },
];

export default function CaretakersTable({
  limit,
  data,
  onSelectCaretaker,
}: {
  limit?: number;
  data?: Caretaker[];
  onSelectCaretaker?: (caretaker: Caretaker) => void;
}) {
  const [page, setPage] = useState(1);
  const maxSlice = page * 8;
  const minSlice = maxSlice - 8;

  function goPage(direction: "prev" | "next") {
    if (direction === "prev") {

      setPage((prevPage) => prevPage - 1);
    } else {
      setPage((prevPage) => prevPage + 1);
    }
  }

  const caretakers = data || mockCuidadores;
  const displayData = limit
    ? caretakers.slice(0, limit)
    : caretakers.slice(minSlice, maxSlice);

  return (
    <div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cuidador</TableHead>
              <TableHead>Especialidad</TableHead>
              <TableHead>Experiencia</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Pacientes</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayData.map((caretaker) => (
              <CaretakerRow
                key={caretaker.id}
                caretaker={caretaker}
                onSelectCaretaker={onSelectCaretaker}
              />
            ))}
          </TableBody>
        </Table>
      </div>
      {!limit && (
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            disabled={page === 1}
            onClick={() => goPage("prev")}
            variant="outline"
            size="sm"
          >
            Anterior
          </Button>
          <Button
            disabled={displayData.length < 8}
            onClick={() => goPage("next")}
            variant="outline"
            size="sm"
          >
            Siguiente
          </Button>
        </div>
      )}
    </div>
  );
}
