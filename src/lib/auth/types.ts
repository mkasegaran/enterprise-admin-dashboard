export type Role = "admin" | "user";

export interface User {
  id: number;
  name: string;
  role: Role;
}

export interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
}
