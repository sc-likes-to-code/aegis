export enum UserRole {
  SUPER_ADMIN = "Super Admin",
  TOURNAMENT_ADMIN = "Tournament Admin",
  STADIUM_MANAGER = "Stadium Manager",
  OPERATIONS_MANAGER = "Operations Manager",
  SECURITY_OFFICER = "Security Officer",
  MEDICAL_OFFICER = "Medical Officer",
  VENDOR = "Vendor",
  VOLUNTEER = "Volunteer",
  ANALYST = "Analyst",
  FAN = "Fan",
  GUEST = "Guest"
}

export const ROLES_LIST = Object.values(UserRole);
