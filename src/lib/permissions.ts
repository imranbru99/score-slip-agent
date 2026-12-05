export const PERMISSIONS = [
  {
    key: "slips.read.own",
    name: "Read own folder",
    description: "View score slips whose learner name matches the name stored on this parent account.",
  },
  {
    key: "slips.read.all",
    name: "Read every slip",
    description: "View every score slip on this install, across learner names.",
  },
  {
    key: "slips.write.all",
    name: "Enter scores",
    description: "File and update a subject, a correct count, and a total for a learner name stored as text.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Role changes stay with admins.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. The server action allows this for admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. The server action allows this for admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the SCORE_PCT queue.",
  },
  {
    key: "jobs.process",
    name: "Run SCORE_PCT",
    description: "Enqueue and run SCORE_PCT so each slip receives its filed line.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the scoreEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit essays about score slips.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit rates, quotes, and the stamp book.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.slips",
    name: "Export slips",
    description: "Download a CSV of every score slip.",
  },
  {
    key: "messages.read",
    name: "Read contact notes",
    description: "View notes sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["slips.read.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
