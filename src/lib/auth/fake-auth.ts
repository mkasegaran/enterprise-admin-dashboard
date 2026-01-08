import { Role, User } from "./types";

export const fakeLogin = (role: Role): User => {
  return {
    id: 1,
    name: role === "admin" ? "Admin User" : "Normal User",
    role,
  };
};
