"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getSession } from "@/lib/auth-session";

export type StudentProfile = {
  name: string;
  email: string;
  studentId: string;
  program: string;
  phone: string;
  avatar: string;
};

type StudentContextValue = {
  savedIds: string[];
  toggleSaved: (gymId: string) => void;
  profile: StudentProfile;
  updateProfile: (profile: Partial<StudentProfile>) => void;
};

const defaultProfile: StudentProfile = {
  name: "Arya Pratama",
  email: "student@telkomuniversity.ac.id",
  studentId: "1301210000",
  program: "S1 Informatika",
  phone: "+62 812-3456-7890",
  avatar: "",
};

const StudentContext = createContext<StudentContextValue | null>(null);

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function StudentProvider({ children }: { children: ReactNode }) {
  const hydrated = useRef(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [profile, setProfile] = useState<StudentProfile>(defaultProfile);

  useEffect(() => {
    const rawSaved = safeParseJson<unknown>(window.localStorage.getItem("fitfinder-saved-gyms"));
    const parsedSavedIds = Array.isArray(rawSaved)
      ? rawSaved.filter((item): item is string => typeof item === "string")
      : null;

    const storedProfile = safeParseJson<Partial<StudentProfile>>(
      window.localStorage.getItem("fitfinder-student-profile")
    );
    const session = getSession();
    const sessionProfile: Partial<StudentProfile> | null =
      session && session.role === "student"
        ? {
            name: session.name || undefined,
            email: session.email || undefined,
            studentId: session.studentId || undefined,
            program: session.program || undefined,
            phone: session.phone || undefined,
            avatar: session.avatar || undefined,
          }
        : null;

    // Prefer stored edits only if they belong to the currently logged-in student
    const matchingStored =
      storedProfile && (!sessionProfile?.email || storedProfile.email === sessionProfile.email)
        ? storedProfile
        : null;

    const nextProfile: StudentProfile = {
      ...defaultProfile,
      ...(sessionProfile ?? {}),
      ...(matchingStored ?? {}),
    };

    const timer = window.setTimeout(() => {
      if (parsedSavedIds) setSavedIds(parsedSavedIds);
      setProfile(nextProfile);
      hydrated.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem("fitfinder-saved-gyms", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    if (!hydrated.current) return;
    window.localStorage.setItem("fitfinder-student-profile", JSON.stringify(profile));
  }, [profile]);

  const value = useMemo(() => ({
    savedIds,
    toggleSaved: (gymId: string) => setSavedIds((ids) => ids.includes(gymId) ? ids.filter((id) => id !== gymId) : [...ids, gymId]),
    profile,
    updateProfile: (updates: Partial<StudentProfile>) => setProfile((prev) => ({ ...prev, ...updates })),
  }), [profile, savedIds]);

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) throw new Error("useStudent must be used inside StudentProvider");
  return context;
}
