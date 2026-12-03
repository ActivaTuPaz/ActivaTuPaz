import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";

export const AUTH_KEY = "lorena_admin_auth";

// Sincroniza localStorage únicamente como pista rápida para evitar parpadeos de ruta;
// la verificación real de sesión se hace siempre contra Firebase Auth (subscribeToAuth).
if (typeof window !== "undefined") {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      localStorage.setItem(AUTH_KEY, "true");
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  });
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(auth.currentUser) || localStorage.getItem(AUTH_KEY) === "true";
}

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  if (typeof window === "undefined") return () => {};
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      localStorage.setItem(AUTH_KEY, "true");
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
    callback(user);
  });
}

export async function login(email: string, password: string): Promise<boolean> {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem(AUTH_KEY, "true");
    return true;
  } catch (error) {
    console.error("Login failed:", error);
    return false;
  }
}

export async function logout(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout failed:", error);
  } finally {
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_KEY);
      window.location.href = "/admin/login";
    }
  }
}
