type Role = "admin" | "user" | "candidate";

type Caretaker = {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  status: string;
  patients: number;
  avatar: string;
};

type User = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};
