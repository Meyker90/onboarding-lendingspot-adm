type userType = "admin" | "user" | "candidate";

type Caretaker = {
  id: number;
  name: string;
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
  type: userType;
  createdAt: string;
  experience: string;
  status: string;
  updatedAt: string;
  avatar: string;
  role: string;
};
