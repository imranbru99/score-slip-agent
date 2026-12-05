import bcrypt from "bcryptjs";
import { distinctMonthDays, heldOnFromKey } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { enqueueScorePct, processDueJobs } from "../src/lib/jobs";
import { scoreLine } from "../src/lib/line";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  const readingLine = scoreLine(18, 20);
  if (readingLine !== "18 of 20, 90 percent.") {
    throw new Error(`Line helper drifted: ${readingLine}`);
  }

  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.scoreSlip.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.quote.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.stamp.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Score Slip install, including roles, account deletion, and scoreEnabled.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Room teacher. Enter scores and run SCORE_PCT. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Parent folder. Read slips whose learner name matches the one name stored on this account.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  if (staffPerms.some((row) => row.permission.key === "users.delete" || row.permission.key === "roles.write")) {
    throw new Error("Staff seed includes a blocked permission.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@scoreslip.test",
      passwordHash: adminHash,
      name: "Ada Crowe",
      phone: "(503) 555-0142",
      title: "Desk lead",
      roomLabel: "Harbor Room",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      email: "staff@scoreslip.test",
      passwordHash: staffHash,
      name: "Eli Navarro",
      phone: "(503) 555-0168",
      title: "Room teacher",
      roomLabel: "Harbor Room",
      roleId: staffRole.id,
    },
  });
  const parent = await prisma.user.create({
    data: {
      email: "user@scoreslip.test",
      passwordHash: userHash,
      name: "Mara Pell",
      phone: "(503) 555-0190",
      title: "Parent",
      roomLabel: "Harbor Room",
      learnerName: "June Pell",
      roleId: userRole.id,
    },
  });

  for (const [email, hash, password] of [
    [admin.email, adminHash, "Admin12345!"],
    [staff.email, staffHash, "Staff12345!"],
    [parent.email, userHash, "User12345!"],
  ] as const) {
    if (!(await bcrypt.compare(password, hash))) throw new Error(`Password check failed for ${email}.`);
  }

  const settings: Array<[string, string]> = [
    ["companyName", "Score Slip"],
    ["supportEmail", "hello@scoreslip.test"],
    ["deskName", "Harbor desk"],
    ["roomName", "Harbor Room"],
    ["scoreEnabled", "true"],
  ];
  for (const [key, value] of settings) {
    await prisma.setting.create({ data: { key, value } });
  }

  const [dayReading, daySpelling, dayMaps, dayListening] = distinctMonthDays(4);
  const slips = [
    {
      subject: "Reading",
      learnerName: "June Pell",
      correctCount: 18,
      totalCount: 20,
      dayKey: dayReading,
      period: "Morning paper",
      note: "Chapter check on the harbor story. Eighteen answers matched the key.",
    },
    {
      subject: "Spelling",
      learnerName: "June Pell",
      correctCount: 15,
      totalCount: 16,
      dayKey: daySpelling,
      period: "Morning paper",
      note: "Word list from the wharf signs. One miss on the word pier.",
    },
    {
      subject: "Maps",
      learnerName: "June Pell",
      correctCount: 8,
      totalCount: 10,
      dayKey: dayMaps,
      period: "Afternoon check",
      note: "Compass points and two street names from North Wharf.",
    },
    {
      subject: "Listening",
      learnerName: "Theo Marsh",
      correctCount: 6,
      totalCount: 8,
      dayKey: dayListening,
      period: "Afternoon check",
      note: "Short directions read aloud. This name is not on the Pell folder.",
    },
  ];
  for (const slip of slips) {
    await prisma.scoreSlip.create({
      data: {
        ...slip,
        takenOn: heldOnFromKey(slip.dayKey),
        enteredById: staff.id,
      },
    });
  }

  await enqueueScorePct(admin.id);
  const summary = await processDueJobs();
  if (summary.completed < 1) throw new Error("SCORE_PCT did not complete during seed.");

  const reading = await prisma.scoreSlip.findFirst({
    where: { subject: "Reading", correctCount: 18, totalCount: 20, learnerName: "June Pell" },
  });
  if (!reading || reading.filedLine !== "18 of 20, 90 percent." || reading.percent !== 90 || !reading.filed) {
    throw new Error(`Seed filed line mismatch: ${reading?.filedLine ?? "missing"}`);
  }

  await prisma.blogPost.create({
    data: {
      slug: "how-the-reading-slip-is-filed",
      title: "How the Reading slip is filed",
      excerpt: "Eighteen correct answers out of twenty become the stamped line 18 of 20, 90 percent.",
      authorName: "Ada Crowe",
      published: true,
      publishedAt: new Date(),
      content: article([
        "Eli Navarro marks a Reading paper for June Pell. Eighteen answers match the key. The paper has twenty questions. He types the subject, the correct count, and the total. He does not type the percent, and he does not photograph the page.",
        "SCORE_PCT divides 18 by 20 and rounds to the nearest whole percent. The result is 90. The filed line is 18 of 20, 90 percent. Spelling and Maps on the same folder use the same shape, each from its own two counts.",
        "Mara Pell holds the parent account. That account stores one learner name, the text June Pell. Her folder lists slips with that exact name. The Listening slip for Theo Marsh stays in the cabinet because the name is different text. June does not have a login.",
        "If scoreEnabled is turned off, the job records a skip and leaves stored lines alone. Turn the flag on in settings, then run SCORE_PCT from the admin button or with npm run jobs. The Reading line is filed again from the same counts.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "one-learner-name-on-the-folder",
      title: "One learner name on the folder",
      excerpt: "A parent account stores a single learner name as text. Slips link by that text, not by a child login.",
      authorName: "Mara Pell",
      published: true,
      publishedAt: new Date(Date.now() - 86400000),
      content: article([
        "When I registered, the desk asked for my name and one learner name. It did not ask for an email for June. There is no password I am supposed to hand to a child. The folder is mine, and the name on it is text.",
        "A slip appears when the learner name typed by the teacher matches June Pell exactly. A shortened name, or a different child in the room, does not land in this folder. Staff can still see every slip, because they file the cabinet.",
        "If I correct a spelling on my profile, the match changes with it. The slips themselves keep the name that was typed when they were filed. The desk lead can edit a slip if the teacher mistyped the name.",
        "That is the whole link. No camera watches the paper. No second account pretends to be the learner. The stamp is a sentence I can read: 18 of 20, 90 percent.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "what-the-percent-line-does-not-decide",
      title: "What the percent line does not decide",
      excerpt: "The stamp is arithmetic from two typed counts. It is not a transcript, a rank, or a comment on the learner.",
      authorName: "Eli Navarro",
      published: true,
      publishedAt: new Date(Date.now() - 172800000),
      content: article([
        "I trust the line only as far as the counts I typed. If I enter 18 and 20, the desk will say 18 of 20, 90 percent. If I swap those numbers by mistake, the stamp will be wrong in a precise way. The paper is still the source.",
        "The line does not say whether the chapter was hard. It does not compare June with Theo. It does not recommend a group for next term. Those conversations happen in the room, not inside SCORE_PCT.",
        "Parents sometimes ask if the percent is official. It is a filing aid for one paper on one day. North Wharf keeps its own records for anything that has to travel outside Harbor Room.",
        "The useful part is speed and a shared sentence. I file the counts. The parent opens one folder and reads the same line I would say aloud. The flag scoreEnabled can pause that filing when the desk is not ready.",
      ]),
    },
  });

  await prisma.quote.createMany({
    data: [
      {
        name: "Mara Pell",
        role: "Parent of June Pell",
        quote: "I open one folder and read the Reading line. I do not keep a second password for June.",
        sortOrder: 1,
      },
      {
        name: "Eli Navarro",
        role: "Room teacher",
        quote: "I type the subject, the correct count, and the total. The stamp writes the percent.",
        sortOrder: 2,
      },
      {
        name: "Ada Crowe",
        role: "Desk lead",
        quote: "Staff can file a slip. They cannot delete an account or rewrite a role.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Single folder",
        slug: "single-folder",
        priceText: "$0",
        period: "on this install",
        description: "One parent account and one learner name, with the slips that match that text.",
        features: "Parent login\nOne learner name stored as text\nCSV of that folder\nDark and light folder",
        sortOrder: 1,
        active: true,
      },
      {
        name: "Room desk",
        slug: "room-desk",
        priceText: "$48",
        period: "posted per term",
        description: "A teacher seat for entering subjects, correct counts, and totals.",
        features: "Staff login\nEnter scores\nRun SCORE_PCT\nNo role edits and no user deletion",
        highlighted: true,
        sortOrder: 2,
        active: true,
      },
      {
        name: "School cabinet",
        slug: "school-cabinet",
        priceText: "$120",
        period: "posted per term",
        description: "The desk lead seat: accounts, the scoreEnabled flag, audit, and the full export.",
        features: "Admin login\nRoles and account deletion\nscoreEnabled flag\nAudit log and full CSV",
        sortOrder: 3,
        active: true,
      },
    ],
  });

  await prisma.stamp.createMany({
    data: [
      { label: "FILED", phrase: "The line is on the slip.", sortOrder: 1 },
      { label: "SCORE", phrase: "Correct count over the total.", sortOrder: 2 },
      { label: "FOLDER", phrase: "One learner name, one parent account.", sortOrder: 3 },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Helen Ortiz",
      email: "helen.ortiz@example.com",
      subject: "Reading line for June",
      message: "Please confirm the Reading slip says 18 of 20, 90 percent. I am asking as a neighbor, not as a second parent account.",
      handled: false,
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
