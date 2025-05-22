"use client";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import CaretakerRow from "../ui/custom/user-row";
import { useState } from "react";
import UserRow from "../ui/custom/user-row";

// Datos de ejemplo
const mockUsers = [
  {
    id: 1,
    name: "María González",
    role: "Default",
    experience: "5 years",
    status: "Active",
    patients: 8,
    avatar: "https://xsgames.co/randomusers/avatar.php?g=female",
  },
  {
    id: 2,
    name: "Juan Pérez",
    role: "Subadmin",
    experience: "3 years",
    status: "Active",
    patients: 6,
    avatar: "https://xsgames.co/randomusers/avatar.php?g=male",
  },
  {
    id: 3,
    name: "Ana Martínez",
    role: "Default",
    experience: "7 years",
    status: "Active",
    patients: 10,
    avatar: "https://xsgames.co/randomusers/avatar.php?g=female",
  },
  {
    id: 4,
    name: "Carlos Rodríguez",
    role: "Default",
    experience: "2 years",
    status: "Inactive",
    patients: 0,
    avatar: "https://picsum.photos/200?random=3",
  },
  {
    id: 5,
    name: "Laura Sánchez",
    role: "Operator",
    experience: "4 years",
    status: "Active",
    patients: 12,
    avatar: "https://picsum.photos/200?random=4",
  },
  {
    id: 6,
    name: "Roberto Fernández",
    role: "Developer",
    experience: "1 year",
    status: "Active",
    patients: 5,
    avatar: "https://picsum.photos/200?random=5",
  },
  {
    id: 7,
    name: "Elena Díaz",
    role: "HR",
    experience: "6 years",
    status: "Active",
    patients: 9,
    avatar: "https://picsum.photos/200?random=6",
  },
  {
    id: 8,
    name: "Elena Díaz",
    role: "HR",
    experience: "6 years",
    status: "Active",
    patients: 9,
    avatar: "https://picsum.photos/200?random=8",
  },
  {
    id: 9,
    name: "Elena Díaz",
    role: "Developer",
    experience: "6 years",
    status: "Active",
    patients: 9,
    avatar: "https://picsum.photos/200?random=14",
  },
  {
    id: 10,
    name: "Elena Díaz",
    role: "Developer",
    experience: "6 years",
    status: "Active",
    patients: 9,
    avatar: "https://picsum.photos/200?random=6",
  },
  {
    id: 11,
    name: "Elena Díaz",
    role: "Subadmin",
    experience: "6 years",
    status: "Active",
    patients: 9,
    avatar: "https://picsum.photos/200?random=9",
  },
  {
    id: 12,
    name: "Elena Díaz",
    role: "Default",
    experience: "6 years",
    status: "Inactive",
    patients: 9,
    avatar: "https://picsum.photos/200?random=6",
  },
  {
    id: 13,
    name: "Elena Díaz",
    role: "Default",
    experience: "6 years",
    status: "Active",
    patients: 9,
    avatar: "https://picsum.photos/200?random=10",
  },
];

export default function UsersTable({
  limit,
  data,
  onSelectCaretaker,
}: {
  limit?: number;
  data?: Caretaker[];
  onSelectCaretaker?: (caretaker: Caretaker) => void;
}) {
  const [page, setPage] = useState(1);
  const maxSlice = page * 10;
  const minSlice = maxSlice - 10;

  function goPage(direction: "prev" | "next") {
    if (direction === "prev") {
      setPage((prevPage) => prevPage - 1);
    } else {
      setPage((prevPage) => prevPage + 1);
    }
  }

  const users = data || mockUsers;
  const displayData = limit
    ? users.slice(0, limit)
    : users.slice(minSlice, maxSlice);

  return (
    <div>
      <div className="rounded-md border">
        <Table className="">
          <TableHeader>
            <TableRow className="">
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Expertise</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayData.map((user) => (
              <UserRow key={user.id} user={user} />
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
            Previous
          </Button>
          <Button
            disabled={displayData.length < 8}
            onClick={() => goPage("next")}
            variant="outline"
            size="sm"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
