import { create } from "zustand";

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
}

const mockUser: User = {
  id: "1",
  name: "John",
  lastName: "Doe",
  email: "john@example.com",
  role: "admin",
  createdAt: "2025-01-01T00:00:00.000Z",
  updatedAt: "2025-01-01T00:00:00.000Z",
};

export const useUserStore = create<UserStore>((set) => ({
  user: mockUser,
  setUser: (user: User | null) => set({ user }),
}));
