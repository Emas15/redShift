import type { ServiceId } from "@/content/types";

export type LabTask = {
  id: string;
  group: string;
  label: string;
  services: ServiceId[];
  reason: string;
};

export type LabPlan = {
  label: string;
  services: ServiceId[];
  reason: string;
};

export const labTasks: LabTask[] = [
  {
    id: "photos",
    group: "S3 · store a file",
    label: "Store photos for an app",
    services: ["s3"],
    reason: "A photo is a file. S3 keeps it in a bucket and gives it back by its key.",
  },
  {
    id: "videos",
    group: "S3 · store a file",
    label: "Store videos",
    services: ["s3"],
    reason: "A video is a file like any other. S3 stores the object. It does not play it or edit it.",
  },
  {
    id: "backups",
    group: "S3 · store a file",
    label: "Keep backups",
    services: ["s3"],
    reason: "A backup is a file you want later. S3 holds it in a bucket until you ask for that key.",
  },
  {
    id: "website-files",
    group: "S3 · store a file",
    label: "Store website files",
    services: ["s3"],
    reason: "Pages, images, and scripts are files. S3 stores each one as an object under a key.",
  },
  {
    id: "logs",
    group: "S3 · store a file",
    label: "Store logs",
    services: ["s3"],
    reason: "A log file is still a file. S3 keeps it. It does not read the lines or answer questions about them.",
  },
  {
    id: "any-file",
    group: "S3 · store a file",
    label: "Store any file, not only a spreadsheet",
    services: ["s3"],
    reason: "S3 stores the bytes. A photo, a backup, and a CSV are the same kind of object.",
  },
  {
    id: "bucket-region",
    group: "S3 · store a file",
    label: "Create a bucket and choose its Region",
    services: ["s3"],
    reason: "The bucket is the container. You name it and choose a Region. The Region stays as you set it.",
  },
  {
    id: "get-by-key",
    group: "S3 · store a file",
    label: "Get a file back by its key",
    services: ["s3"],
    reason: "The key is the object's name inside the bucket. The bucket plus the key is how S3 finds that one file.",
  },
  {
    id: "private-bucket",
    group: "S3 · store a file",
    label: "Keep a new bucket private",
    services: ["s3"],
    reason: "A new bucket is private. Block Public Access stays on, including the four settings under it.",
  },
  {
    id: "public-on-purpose",
    group: "S3 · store a file",
    label: "Make a file public on purpose",
    services: ["s3"],
    reason: "Turning Block Public Access off is how a bucket becomes public. Leave it on unless you mean to.",
  },
  {
    id: "raw-and-clean",
    group: "S3 · store a file",
    label: "Keep raw files and cleaned files apart",
    services: ["s3"],
    reason: "raw-data holds the file you received. clean-data holds the result. They are two buckets.",
  },
  {
    id: "sign-in",
    group: "IAM · decide access",
    label: "Give a teammate a sign-in",
    services: ["iam"],
    reason: "A person signs in as an IAM user. The root user is not the everyday sign-in.",
  },
  {
    id: "shared-policy",
    group: "IAM · decide access",
    label: "Share one policy across a team",
    services: ["iam"],
    reason: "A group is a set of users. One policy on the group covers everyone in it.",
  },
  {
    id: "not-root",
    group: "IAM · decide access",
    label: "Stop using the root user every day",
    services: ["iam"],
    reason: "Root can do everything. Everyday work uses an IAM user or a role, with only the access that work needs.",
  },
  {
    id: "mfa",
    group: "IAM · decide access",
    label: "Add a second check at sign-in",
    services: ["iam"],
    reason: "MFA is a second check on an identity. IAM is where that identity lives. Protect root with it, and use it for users too.",
  },
  {
    id: "assume-role",
    group: "IAM · decide access",
    label: "Let a service assume a role",
    services: ["iam"],
    reason: "A role is assumed for a while. Glue can use it. No password is stored on the job.",
  },
  {
    id: "no-password-in-app",
    group: "IAM · decide access",
    label: "Keep a password out of an application",
    services: ["iam"],
    reason: "An application should assume a role. It should not keep a copy of someone's keys.",
  },
  {
    id: "least-access",
    group: "IAM · decide access",
    label: "Grant only the access one task needs",
    services: ["iam"],
    reason: "A policy lists the actions and the resources. Anything it does not allow stays denied.",
  },
  {
    id: "default-deny",
    group: "IAM · decide access",
    label: "See what happens when nothing allows the request",
    services: ["iam"],
    reason: "No allow means deny. An explicit deny also wins over an allow.",
  },
  {
    id: "who-opens-bucket",
    group: "IAM and S3 · a private file",
    label: "Decide who can open a bucket",
    services: ["iam", "s3"],
    reason: "S3 holds the bucket. IAM decides who is allowed to use it. The name of the bucket is not permission.",
  },
  {
    id: "app-reads-photos",
    group: "IAM and S3 · a private file",
    label: "Let an app read photos, and keep the bucket private",
    services: ["iam", "s3"],
    reason: "The photos stay in a private bucket. The app assumes a role that is allowed to read them.",
  },
  {
    id: "teammate-uploads",
    group: "IAM and S3 · a private file",
    label: "Let a teammate upload, and block everyone else",
    services: ["iam", "s3"],
    reason: "The teammate is an IAM user. The bucket stays private for everyone the policy does not allow.",
  },
  {
    id: "job-two-buckets",
    group: "IAM and S3 · a private file",
    label: "Let a job read one bucket and write another",
    services: ["iam", "s3"],
    reason: "The role allows GetObject on raw-data and PutObject on clean-data. Both buckets stay private.",
  },
  {
    id: "discover-shape",
    group: "Glue · prepare data",
    label: "Discover the columns in a folder of files",
    services: ["iam", "s3", "glue"],
    reason: "The files stay in S3. A crawler infers their shape. IAM lets that work read the bucket.",
  },
  {
    id: "catalog",
    group: "Glue · prepare data",
    label: "Write a catalog of the data, not a second copy",
    services: ["iam", "s3", "glue"],
    reason: "The catalog describes where the data lives and what the columns are. The rows stay in S3.",
  },
  {
    id: "clean-csv",
    group: "Glue · prepare data",
    label: "Clean a CSV and drop empty amounts",
    services: ["iam", "s3", "glue"],
    reason: "The CSV lives in S3. The Glue script drops empty amounts. IAM gives the job a role so it can read and write.",
  },
  {
    id: "parquet-reports",
    group: "Glue · prepare data",
    label: "Write a file that reports can use",
    services: ["iam", "s3", "glue"],
    reason: "The job reads the raw file and writes parquet to clean-data. Glue does not choose the rule. The script does.",
  },
  {
    id: "raw-to-clean",
    group: "Glue · prepare data",
    label: "Move data from a raw bucket to a clean bucket",
    services: ["iam", "s3", "glue"],
    reason: "raw-data is the source. clean-data is the target. The role may read one and write the other.",
  },
  {
    id: "serverless-job",
    group: "Glue · prepare data",
    label: "Run a job without keeping a server on",
    services: ["iam", "s3", "glue"],
    reason: "Glue brings workers for the run, then they stop. The data stays in the buckets the job used.",
  },
  {
    id: "leave-source",
    group: "Glue · prepare data",
    label: "Prepare data and leave the source where it is",
    services: ["iam", "s3", "glue"],
    reason: "The job writes a result. The source file stays in its own bucket. The catalog is not a copy of the rows.",
  },
];

export function isLabTask(id: string) {
  return labTasks.some((task) => task.id === id);
}

export function planLab(id: string): LabPlan | null {
  const task = labTasks.find((item) => item.id === id);
  if (!task) return null;
  return { label: task.label, services: task.services, reason: task.reason };
}

export function labTaskGroups() {
  const groups: { name: string; tasks: LabTask[] }[] = [];
  for (const task of labTasks) {
    const found = groups.find((group) => group.name === task.group);
    if (found) found.tasks.push(task);
    else groups.push({ name: task.group, tasks: [task] });
  }
  return groups;
}
