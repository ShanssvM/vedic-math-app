import { queryClient, apiRequest } from "./queryClient";
import { type User, type LoginRequest } from "@shared/schema";

export const authApi = {
  login: async (credentials: LoginRequest): Promise<User> => {
    const response = await apiRequest("POST", "/api/login", credentials);
    return response.json();
  },

  register: async (data: { username: string; password: string }): Promise<User> => {
    const response = await apiRequest("POST", "/api/register", data);
    return response.json();
  },

  logout: async (): Promise<void> => {
    await apiRequest("POST", "/api/logout");
  },

  getCurrentUser: async (): Promise<User | null> => {
    try {
      const response = await fetch("/api/user", { credentials: "include" });
      if (!response.ok) return null;
      return response.json();
    } catch {
      return null;
    }
  }
};

export const invalidateAuthQueries = () => {
  queryClient.invalidateQueries({ queryKey: ["/api/user"] });
};
