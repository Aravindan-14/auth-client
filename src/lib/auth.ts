import { api } from "./axios";
import { LoginInput, RegisterInput } from "@/schemas/auth.schema";

export const registerUser = (data: RegisterInput) =>
  api.post("/auth/register", data);

export const loginUser = (data: LoginInput) =>
  api.post("/auth/login", data);

export const logoutUser = () => api.post("/auth/logout");
