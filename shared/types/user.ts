import { UserRole } from "../constants/roles";

export interface UserDTO {
  id: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  isVerified: boolean;
  createdAt: string;
}

export interface UserProfileDTO {
  id: string;
  userId: string;
  name: string;
  avatarUrl: string | null;
  language: string;
  timezone: string;
  theme: string;
}

export interface UserSettingsDTO {
  id: string;
  userId: string;
  darkMode: boolean;
  themeColor: string;
  units: "metric" | "imperial";
  keyboardShortcutsEnabled: boolean;
}

export interface UserSessionDTO {
  user: UserDTO;
  profile: UserProfileDTO;
  settings: UserSettingsDTO;
}
