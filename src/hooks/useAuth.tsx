"use client";

import { createContext, useContext } from "react";

interface AuthState {
	roles: string[];
	permissions: string[];
}

const AuthContext = createContext<AuthState>({ roles: [], permissions: [] });

export function AuthProvider({ roles, permissions, children }: AuthState & { children: React.ReactNode }) {
	return <AuthContext value={{ roles, permissions }}>{children}</AuthContext>;
}

export function useAuth(): AuthState {
	return useContext(AuthContext);
}
