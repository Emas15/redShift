import type { Dialect, ServiceId } from "./types";

export type Glyph =
  | "file"
  | "user"
  | "group"
  | "policy"
  | "decision"
  | "lock"
  | "s3"
  | "iam"
  | "glue";

export type PicNode = {
  glyph: Glyph;
  title: string;
  caption: string;
};

export type PicCluster = {
  name: string;
  flow: "row" | "stack";
  nodes: PicNode[];
  join?: string;
  above?: { node: PicNode; via: string };
};

export type Picture = {
  intro: string;
  links: string[];
  clusters: PicCluster[];
};

export type LessonStep = {
  glyph: Glyph;
  title: string;
  body: string;
};

export type LessonQuiz = {
  prompt: string;
  options: string[];
  answerIndex: number;
  why: string;
};

export type Lesson = {
  audience: string;
  what: string;
  use: string;
  picture: Picture;
  steps: LessonStep[];
  breakdown: string[];
  example: string;
  analogy: string;
  lifecycle: string[];
  practice: string;
  cost: string;
  quiz: LessonQuiz[];
};

const iamEngineer: Lesson = {
  audience: "Data engineer",
  what: "IAM decides who can do what on which resource.",
  use: "Every AWS call is checked here before it is allowed. A person gets a user. A service gets a role.",
  picture: {
    intro: "A request arrives as an identity. IAM reads the policies and returns allow or deny.",
    links: ["asks", "returns"],
    clusters: [
      {
        name: "Who",
        flow: "row",
        nodes: [
          { glyph: "user", title: "IAM user", caption: "a person, has a password" },
          { glyph: "group", title: "IAM group", caption: "users only" },
          { glyph: "iam", title: "IAM role", caption: "assumed, no password" },
        ],
      },
      {
        name: "Check",
        flow: "stack",
        join: "reads",
        nodes: [
          { glyph: "iam", title: "IAM", caption: "evaluates the call" },
          { glyph: "policy", title: "Policy", caption: "explicit deny wins" },
        ],
      },
      {
        name: "Result",
        flow: "row",
        nodes: [{ glyph: "decision", title: "Allow or deny", caption: "no allow means deny" }],
      },
    ],
  },
  steps: [
    {
      glyph: "user",
      title: "A user is a person",
      body: "An IAM user is an identity for a person or an application you run yourself. It can have a password and long-term access keys. A Glue job is not a person, so it should not carry a user's password.",
    },
    {
      glyph: "group",
      title: "A group is only users",
      body: "A group collects IAM users so they can share policies. A user can be in more than one group. A group cannot contain a role, another group, or a job. You attach the policy to the group instead of copying it onto every person.",
    },
    {
      glyph: "iam",
      title: "A role is assumed",
      body: "A role has no password. A trusted service assumes it and receives temporary credentials. For Glue, the trust policy lets glue.amazonaws.com call sts:AssumeRole. The job then acts with the permissions on that role.",
    },
    {
      glyph: "policy",
      title: "Policies are the rules",
      body: "A policy is a JSON document of Allow and Deny statements. IAM looks at every statement that applies. By default a request is denied. An explicit Deny beats an Allow. If nothing allows the action, the request is still denied. That last case is an implicit deny.",
    },
    {
      glyph: "decision",
      title: "The result is allow or AccessDenied",
      body: "The question is always who, which action, and which resource. Least privilege means the policy lists only the actions and resources that task needs. The account root user is not the identity you use for a job.",
    },
  ],
  breakdown: [
    "User: a person, with a password or long-term keys.",
    "Group: a set of users. Roles cannot join.",
    "Role: temporary permission a service assumes.",
    "Policy: Allow or Deny for an action on a resource.",
  ],
  example:
    "A Glue job needs s3:GetObject on one bucket and s3:PutObject on another. You attach those actions to a role, and the job assumes that role. You do not create a user for the job.",
  analogy:
    "IAM is the guard holding the list. A user is an ID card. A group is a team that shares one list. A role is a visitor pass that expires. A line that says never beats a line that says yes.",
  lifecycle: [
    "A person or a service makes a request.",
    "IAM finds the identity: a user or a role.",
    "IAM evaluates every applicable policy, denies first.",
    "The call is allowed, or AWS returns AccessDenied.",
  ],
  practice:
    "Give the role only the actions and resources that one job needs. Keep the root user locked with MFA, and do not put long-term keys in a script.",
  cost: "IAM users, groups, roles, and policies have no separate charge.",
  quiz: [
    {
      prompt: "A Glue job must read and write S3. Which identity should the job use?",
      options: [
        "An IAM user, with the access key pasted into the script",
        "An IAM group that the job joins",
        "An IAM role the job assumes",
        "The AWS account root user",
      ],
      answerIndex: 2,
      why: "A role gives the service temporary credentials. A group can contain users, not jobs. Root is not a daily identity, and a long-term key in a script is what a role is meant to replace.",
    },
    {
      prompt: "One statement allows s3:GetObject. Another statement explicitly denies it. What does IAM do?",
      options: [
        "Allows the call, because an allow exists",
        "Denies the call. An explicit deny wins",
        "Asks the caller to choose",
        "Deletes the object",
      ],
      answerIndex: 1,
      why: "IAM evaluates deny first. One applicable Deny overrides any Allow. If there is no Deny and also no Allow, the call is still denied. That is an implicit deny.",
    },
    {
      prompt: "Who can be a member of an IAM group?",
      options: ["An IAM user", "An IAM role", "An S3 bucket", "A Glue job"],
      answerIndex: 0,
      why: "A group is a collection of IAM users. You attach policies to the group. A role is assumed. It does not join a group. A job uses a role.",
    },
  ],
};

const iamGeneral: Lesson = {
  audience: "Plain language",
  what: "IAM decides who is signed in, and what they are allowed to do.",
  use: "A person or an application asks to use an AWS resource. IAM checks a policy, then allows that request or denies it.",
  picture: {
    intro: "Someone signs in. IAM reads the policies and allows the request or denies it.",
    links: ["asks", "decides"],
    clusters: [
      {
        name: "Who",
        flow: "row",
        nodes: [{ glyph: "user", title: "A person", caption: "or an application" }],
      },
      {
        name: "Check",
        flow: "stack",
        join: "reads",
        nodes: [
          { glyph: "iam", title: "IAM", caption: "checks the request" },
          { glyph: "policy", title: "A policy", caption: "the permissions" },
        ],
      },
      {
        name: "Answer",
        flow: "row",
        nodes: [{ glyph: "decision", title: "Allow or deny", caption: "default is deny" }],
      },
    ],
  },
  steps: [
    {
      glyph: "iam",
      title: "IAM controls access to AWS",
      body: "IAM answers two questions. Who is authenticated, meaning signed in? Who is authorized, meaning allowed to use a resource? A person or an application makes a request. IAM checks it before AWS does the work. IAM does not store your files, and it does not change them.",
    },
    {
      glyph: "lock",
      title: "The root user is not for every day",
      body: "A new account has one identity, the root user, and it can do everything in the account. AWS says not to use it for everyday tasks. Create other identities for people. Protect the root user with MFA, a second check at sign-in. AWS recommends MFA for users too.",
    },
    {
      glyph: "user",
      title: "Users sign in. Groups share permissions",
      body: "An IAM user is an identity in your account. A person signs in with the account, a username, and a password. A group is a collection of IAM users. Attach a policy to the group and every user in it gets those permissions. A user can be in more than one group. A group cannot contain another group.",
    },
    {
      glyph: "iam",
      title: "A role is assumed for a while",
      body: "A role has permissions, but it is not one person's password. A person or an AWS service assumes the role and receives temporary credentials. When that session ends, the credentials expire. An application should assume a role instead of keeping a copy of someone's keys.",
    },
    {
      glyph: "policy",
      title: "A policy allows or denies",
      body: "A policy says what an identity may do to which resource. By default every request is denied. An allow grants that action. An explicit deny overrides any allow. If no policy allows the request, it stays denied.",
    },
  ],
  breakdown: [
    "User: a person who signs in to the account.",
    "Group: a set of users that share one policy.",
    "Role: permissions someone or something assumes for a while.",
    "Policy: allow or deny. No allow means deny.",
  ],
  example:
    "You create an IAM user for yourself and one for a teammate. You put both in a group and attach one policy for the work they share. Neither of you uses the root user. An application does not get your password. It assumes a role for that task.",
  analogy:
    "IAM is the front desk of the account. Signing in shows who is asking. The list on the desk is the policy. If that list does not allow the request, the answer is no.",
  lifecycle: [
    "A person or an application signs in.",
    "They ask to do something to a resource.",
    "IAM evaluates the policies that apply.",
    "The request is allowed, or it is denied.",
  ],
  practice:
    "Do everyday work as an IAM user or a role, not as root. Turn on MFA. Put shared permissions on a group. Grant only the access that task needs.",
  cost: "IAM users, groups, roles, and policies have no separate charge. You pay when those identities use other AWS services.",
  quiz: [
    {
      prompt: "What does IAM decide?",
      options: [
        "Where a file is stored",
        "Who is signed in, and what they are allowed to do",
        "How to clean a table",
        "Which Region a bucket uses",
      ],
      answerIndex: 1,
      why: "IAM is access control. It authenticates the person or application, then checks policies to allow or deny the request. It does not store or transform the data.",
    },
    {
      prompt: "Which identity should you use for everyday work?",
      options: [
        "The root user, because it can do everything",
        "An IAM user or a role, with only the access that work needs",
        "Anyone who knows the account email",
        "A public link to the resource",
      ],
      answerIndex: 1,
      why: "The account starts with the root user, and AWS says not to use it for everyday tasks. You create other identities and grant the permissions they need. Protect the root user with MFA.",
    },
    {
      prompt: "No policy allows the action, and none explicitly denies it. What happens?",
      options: [
        "The request is allowed, because nothing said no",
        "The request is denied",
        "IAM asks the caller to choose",
        "The resource is deleted",
      ],
      answerIndex: 1,
      why: "Requests are denied by default. An allow is what grants access. An explicit deny also denies the request, and it beats an allow.",
    },
  ],
};

const s3Engineer: Lesson = {
  audience: "Data engineer",
  what: "S3 stores objects in a bucket, addressed by a key.",
  use: "You put files in and get files out. S3 does not run SQL, and it is not a database.",
  picture: {
    intro: "An object is put into a bucket at a key. The public lock stays on.",
    links: ["PutObject", "addressed by"],
    clusters: [
      {
        name: "Object",
        flow: "row",
        nodes: [{ glyph: "file", title: "sales.csv", caption: "the object" }],
      },
      {
        name: "Bucket",
        flow: "row",
        above: {
          via: "blocks",
          node: { glyph: "lock", title: "Block Public Access", caption: "on by default" },
        },
        nodes: [{ glyph: "s3", title: "raw-data", caption: "the bucket" }],
      },
      {
        name: "Key",
        flow: "row",
        nodes: [{ glyph: "policy", title: "sales/\u200B2026/\u200Bsales.csv", caption: "the object key" }],
      },
    ],
  },
  steps: [
    {
      glyph: "s3",
      title: "A bucket is the container",
      body: "You create a general purpose bucket in one Region. In the shared global namespace the name must be unique across accounts in that partition, so raw-data is a teaching name. In a real account you add a suffix, such as raw-data-emtiaz. The name cannot be changed later.",
    },
    {
      glyph: "file",
      title: "The file is an object",
      body: "S3 stores objects, not rows in a table. sales.csv is one object. S3 does not look inside it, does not drop nulls, and does not run SQL.",
    },
    {
      glyph: "policy",
      title: "The key is the address",
      body: "Inside the bucket the object name is the key. sales/2026/sales.csv is one key. The slashes look like folders. They are part of the key. S3 is a flat store, and the prefix is how you group keys.",
    },
    {
      glyph: "lock",
      title: "Block Public Access stays on",
      body: "New buckets turn all four Block Public Access settings on. Those settings stop a public ACL or a public bucket policy from opening the bucket to the internet. They do not cancel an IAM role that is allowed to call GetObject.",
    },
    {
      glyph: "iam",
      title: "Reads still go through IAM",
      body: "Putting an object in the bucket does not publish it. A later GetObject succeeds only when IAM allows that caller, that action, and that key. Athena can query objects that stay in the bucket. Athena does not take a copy into itself.",
    },
  ],
  breakdown: [
    "Bucket: the container. The name is unique in the global namespace.",
    "Object: the file itself.",
    "Key: the object's address inside the bucket.",
    "Block Public Access: stops public ACLs and public policies.",
  ],
  example:
    "You put sales.csv at the key sales/2026/sales.csv in the bucket raw-data. A job later calls s3:GetObject on that key. S3 returns the bytes. It does not query them.",
  analogy:
    "The bucket is a cabinet with one name. The object is a paper on a shelf. The key is the label on that shelf. The lock stops strangers. Someone who is allowed can still be let in.",
  lifecycle: [
    "You create the bucket and leave Block Public Access on.",
    "You put an object at a key.",
    "A caller asks for that key.",
    "IAM allows the call, or S3 refuses it.",
  ],
  practice:
    "Leave Block Public Access on. Name the bucket so it cannot clash, and let callers read only the prefixes they need.",
  cost: "You pay for the storage you use, the requests you make, and data transferred out. The public lock does not remove the storage charge. Prices depend on the storage class and the Region.",
  quiz: [
    {
      prompt: "sales.csv is stored in bucket raw-data at sales/2026/sales.csv. What is the key?",
      options: [
        "raw-data",
        "sales/2026/sales.csv",
        "The IAM role that reads it",
        "The CSV header row",
      ],
      answerIndex: 1,
      why: "The bucket is the container. The key is the object address inside it. The slashes are part of that key, not a real directory tree.",
    },
    {
      prompt: "Another account tries to create a bucket with the same name in the shared global namespace. What is true?",
      options: [
        "Both accounts can own that name",
        "S3 invents a suffix for the second account",
        "The name only has to be unique inside one folder",
        "The create fails until the existing bucket is deleted",
      ],
      answerIndex: 3,
      why: "General purpose buckets in the shared global namespace must have a name that no other account in the partition is using. After the bucket is deleted, the name can be taken again.",
    },
    {
      prompt: "Block Public Access is on for a new bucket. Which statement is true?",
      options: [
        "A public policy or public ACL cannot open the bucket to the internet",
        "Your own IAM role is also blocked from every read",
        "S3 starts running SQL over the objects",
        "Objects with a null value are deleted",
      ],
      answerIndex: 0,
      why: "The four Block Public Access settings stop public access. They do not replace IAM. A role that is allowed s3:GetObject can still read. S3 does not query the object.",
    },
  ],
};

const s3General: Lesson = {
  audience: "Plain language",
  what: "S3 stores any file, and gives it back when you ask.",
  use: "A photo, a video, a backup, a website file, or data for an app. S3 keeps the file. It does not open it or edit it.",
  picture: {
    intro: "You create a bucket, upload any file as an object, and get that object back by its key.",
    links: ["upload", "find with"],
    clusters: [
      {
        name: "File",
        flow: "row",
        nodes: [{ glyph: "file", title: "Any file", caption: "photo, video, backup" }],
      },
      {
        name: "Bucket",
        flow: "row",
        above: {
          via: "stays",
          node: { glyph: "lock", title: "Private", caption: "by default" },
        },
        nodes: [{ glyph: "s3", title: "A bucket", caption: "one container" }],
      },
      {
        name: "Key",
        flow: "row",
        nodes: [{ glyph: "policy", title: "A key", caption: "the object's name" }],
      },
    ],
  },
  steps: [
    {
      glyph: "file",
      title: "S3 stores any file",
      body: "Amazon S3 is object storage. People use it for photos, videos, website files, backups, logs, and app data. A spreadsheet is one kind of file. It is not the only kind. S3 holds the bytes. It does not crop a photo, clean a table, or answer a question about what is inside.",
    },
    {
      glyph: "s3",
      title: "A bucket is the container",
      body: "To store something, you create a bucket, give it a name, and choose a Region. The file stays in that Region unless you copy it out. For the usual general purpose bucket in the shared global namespace, that name cannot already belong to another account. You cannot rename the bucket later.",
    },
    {
      glyph: "file",
      title: "An object is the file plus a short description",
      body: "The object is the file itself and metadata, such as when it last changed and what type of file it is. You can add your own notes too. The file can be empty, or very large, up to about 50 TB.",
    },
    {
      glyph: "policy",
      title: "The key is how you get it back",
      body: "Every object has one key. That key is its name inside the bucket. AWS uses an example like photos/puppy.jpg. The slash looks like a folder. It is part of the name. The bucket plus the key is how S3 finds that one object.",
    },
    {
      glyph: "lock",
      title: "New buckets are private",
      body: "Buckets and the objects in them are private until you grant access. Block Public Access is on for a new bucket, so the internet cannot open it. Knowing the bucket name is not permission. You allow the people or apps that should have the file.",
    },
  ],
  breakdown: [
    "Object: a file, plus metadata that describes it.",
    "Bucket: the container. You name it and choose a Region.",
    "Key: the object's name inside the bucket.",
    "Private: strangers cannot open it unless you allow them.",
  ],
  example:
    "You create a bucket for a photo app and choose a Region near your users. You upload a picture with the key photos/puppy.jpg. Later the app asks for that key and S3 returns the picture. S3 did not crop it or describe it.",
  analogy:
    "S3 is a locked storeroom in one city. You can leave any box there: a photo, a backup, or a video. The label on the box is the key. The storeroom does not unpack the box.",
  lifecycle: [
    "You create a bucket and choose its Region.",
    "You upload an object under a key.",
    "Later you ask for that same key.",
    "S3 returns the file, or refuses if you are not allowed.",
  ],
  practice:
    "Leave Block Public Access on unless you truly need a public file. Choose the Region on purpose, because the file stays there. Use a clear key. If you need the previous copy after someone replaces a file, turn versioning on. It is off until you enable it.",
  cost: "You pay for what you use: how much you store, how often you ask for files, and data sent out. You do not reserve a fixed amount up front. The price depends on the Region and on the storage class. A file you open often and a file you archive do not cost the same to keep.",
  quiz: [
    {
      prompt: "What is S3 for?",
      options: [
        "Only cleaning CSV files",
        "Storing any file and getting it back later",
        "Running SQL on the file",
        "Replacing a database table",
      ],
      answerIndex: 1,
      why: "S3 is object storage for any amount of data: apps, websites, backups, archives, and analytics. It stores the file. It does not clean it or query it.",
    },
    {
      prompt: "How does S3 find one file?",
      options: [
        "By the bucket and the key",
        "By opening the file and reading what is inside",
        "By an IAM user's password",
        "By a Glue script",
      ],
      answerIndex: 0,
      why: "You create a bucket, then each object has one key, its name inside that bucket. Together they identify the object. The official example is a bucket plus a key such as photos/puppy.jpg.",
    },
    {
      prompt: "You just created a bucket. What is true?",
      options: [
        "Anyone who knows the name can download the files",
        "The bucket and its objects are private until you grant access",
        "S3 publishes the files to the internet",
        "Only CSV files can be uploaded",
      ],
      answerIndex: 1,
      why: "Buckets and objects are private by default. Block Public Access is on for a new bucket. You have to grant access. The name alone is not permission.",
    },
  ],
};

const glueEngineer: Lesson = {
  audience: "Data engineer",
  what: "Glue runs the ETL script you write.",
  use: "A job reads data, transforms it, writes the result, and then the workers stop.",
  picture: {
    intro: "The job assumes a role, reads a source, runs your script, and writes a target.",
    links: ["GetObject", "PutObject"],
    clusters: [
      {
        name: "Source",
        flow: "row",
        nodes: [{ glyph: "s3", title: "raw-data", caption: "object to read" }],
      },
      {
        name: "Job",
        flow: "row",
        above: {
          via: "assumes",
          node: { glyph: "iam", title: "GlueRole", caption: "sts:AssumeRole" },
        },
        nodes: [{ glyph: "glue", title: "Glue job", caption: "your script" }],
      },
      {
        name: "Target",
        flow: "row",
        nodes: [{ glyph: "s3", title: "clean-data", caption: "Parquet written" }],
      },
    ],
  },
  steps: [
    {
      glyph: "glue",
      title: "You create a job",
      body: "An AWS Glue ETL job is the unit of work. For this lesson the job is an Apache Spark job. You choose the role, and you provide the script. Glue does not invent the business rule.",
    },
    {
      glyph: "iam",
      title: "The job assumes a role",
      body: "The role's trust policy must allow glue.amazonaws.com to call sts:AssumeRole. The permissions policy allows s3:GetObject on the source and s3:PutObject on the target. No role means the read fails with AccessDenied. A real job also needs permission to write its logs. The managed policy AWSGlueServiceRole covers that, separate from the bucket permissions.",
    },
    {
      glyph: "file",
      title: "The script is the rule",
      body: "A beginner script reads s3://raw-data/sales.csv, drops rows where amount is null with na.drop, and writes Parquet to s3://clean-data/sales/. If the script does not drop or fill the null, the null stays. Glue only runs what you wrote.",
    },
    {
      glyph: "s3",
      title: "Workers exist for the run",
      body: "Glue provisions Spark workers when the job starts and releases them when it ends. You do not keep a cluster. You are not charged for startup or shutdown time. Spark jobs need at least 2 DPUs. Glue 2.0 and later have a one-minute minimum, then bill by the second.",
    },
    {
      glyph: "policy",
      title: "The target is a new object",
      body: "Parquet in clean-data is the output, not a second copy of the CSV inside Glue. The raw object stays where it was. Athena can query the output later. The dataset remains in S3.",
    },
  ],
  breakdown: [
    "Job: the ETL task you create.",
    "Script: your rule, such as na.drop on amount.",
    "Role: how the job is allowed to touch S3.",
    "Run: workers start, the script runs, workers stop.",
  ],
  example:
    "sales.csv has a null amount. The script calls na.drop on amount and writes Parquet to clean-data. Glue does not choose a fill value unless that fill is in the script.",
  analogy:
    "Glue is a washing machine. You set the cycle in the script. The machine runs that cycle, then it stops. It does not decide which clothes are dirty.",
  lifecycle: [
    "The job starts and assumes its IAM role.",
    "The role is allowed to read the source.",
    "Your script transforms the rows.",
    "The role is allowed to write the target, then the workers stop.",
  ],
  practice:
    "Keep the role to the buckets that job uses. Put the null rule in the script, and do not leave a bucket public so the job can read it.",
  cost: "You pay for DPU-hours while the job runs. Billing is per second after a one-minute minimum on Glue 2.0 and later, and the rate depends on the Glue version and the Region. A wider scan costs more because the workers run longer. Startup and shutdown are not charged.",
  quiz: [
    {
      prompt: "A row has a null amount. What drops that row?",
      options: [
        "Glue, because nulls are always invalid",
        "The IAM role",
        "na.drop in the script you wrote",
        "S3, because the file is a CSV",
      ],
      answerIndex: 2,
      why: "Glue runs the script. The script is the rule. If you never drop or fill the null, it is still in the data.",
    },
    {
      prompt: "The job reads s3://raw-data/sales.csv. Why is that call allowed?",
      options: [
        "Glue skips IAM for jobs",
        "The bucket has to be public",
        "The script contains the root password",
        "The job assumes a role whose policy allows s3:GetObject",
      ],
      answerIndex: 3,
      why: "The job uses the role you select. That role needs permission for the action and the resource. Public access is not how a job should read data.",
    },
    {
      prompt: "The script finishes. What is true about the workers?",
      options: [
        "Glue stops them. You pay for the time they ran",
        "They stay until you terminate a server you manage",
        "Glue keeps the dataset inside the Glue service",
        "The workers become an IAM group",
      ],
      answerIndex: 0,
      why: "Glue provisions workers for the run and releases them afterward. You are billed for DPU-hours of run time, not for a cluster you leave up. The data you wrote is in the target bucket.",
    },
  ],
};

const glueGeneral: Lesson = {
  audience: "Plain language",
  what: "Glue discovers your data and can prepare it, without a server you manage.",
  use: "It records the shape of data from many sources. A job can then move or change that data. The data stays in those stores.",
  picture: {
    intro: "A crawler reads the shape of your data and writes it to the catalog. A job can then prepare that data.",
    links: ["crawl", "then"],
    clusters: [
      {
        name: "Data",
        flow: "row",
        nodes: [{ glyph: "file", title: "Your data", caption: "files or a database" }],
      },
      {
        name: "Catalog",
        flow: "row",
        above: {
          via: "writes",
          node: { glyph: "policy", title: "A crawler", caption: "infers the shape" },
        },
        nodes: [{ glyph: "glue", title: "The catalog", caption: "a description" }],
      },
      {
        name: "Job",
        flow: "row",
        nodes: [{ glyph: "file", title: "A job", caption: "prepare or move" }],
      },
    ],
  },
  steps: [
    {
      glyph: "glue",
      title: "Glue connects and prepares data",
      body: "AWS Glue is a serverless data integration service. It helps you discover, prepare, move, and combine data from many sources, for analytics or for an application. Serverless means you do not set up a cluster or keep a server running. Glue brings capacity for the work, then releases it.",
    },
    {
      glyph: "policy",
      title: "A crawler discovers the shape",
      body: "A crawler connects to a data store, such as files or a database. It infers the format and the schema, including column names and types. Built-in classifiers recognize common formats such as JSON and CSV. You do not have to type every column by hand.",
    },
    {
      glyph: "glue",
      title: "The catalog stores the description",
      body: "The crawler writes that metadata to the Data Catalog as a table, inside a database. The table records where the data lives and what shape it has. The rows stay in the original store. The catalog is the index, not a second copy of the data.",
    },
    {
      glyph: "file",
      title: "A job prepares or moves the data",
      body: "An ETL job reads from a source and writes to a target. Those can be the tables the catalog describes. You can build the job visually in Glue Studio, which generates the code, or you can write the script. Glue runs that job. It does not choose the business rule for you.",
    },
    {
      glyph: "s3",
      title: "The data stays where you put it",
      body: "When the job finishes, the result is in the store the job wrote to. The source is still in its own store. Other analytics tools can use the catalog to find that data. Glue does not become the place that holds the rows.",
    },
  ],
  breakdown: [
    "Crawler: looks at a data store and infers its schema.",
    "Catalog: the description. Where the data is, and its columns.",
    "Job: reads, changes, and writes data the way you defined.",
    "Serverless: workers exist for the run, then they stop.",
  ],
  example:
    "You point a crawler at a folder of order files. It writes a table in the Data Catalog with columns such as order id, date, and amount. The files stay where they were. A job then reads those files, keeps the rows you defined, and writes a new dataset for reports.",
  analogy:
    "Glue's catalog is a library index. The crawler writes the cards. The cards are not the books. A job follows the instructions you gave, then the workers leave. The books stay on the shelves you chose.",
  lifecycle: [
    "You point a crawler at a data store.",
    "The crawler infers the schema and writes a table in the Data Catalog.",
    "A job reads and writes the data stores those tables describe.",
    "The run ends. The data remains where the job put it.",
  ],
  practice:
    "Let a crawler fill the catalog when the files share a regular shape. Check that the table points at the right location, because the catalog entry is a description. Give each job only the sources and targets it needs.",
  cost: "You pay for the time Glue is working, such as a crawler run or a job run. You are not paying for a server that stays on between runs. A larger amount of data usually means a longer run.",
  quiz: [
    {
      prompt: "What is Glue for?",
      options: [
        "Deciding who may sign in to AWS",
        "Discovering data and preparing or moving it, without a server you manage",
        "Being the only place a file is stored",
        "Replacing a bucket",
      ],
      answerIndex: 1,
      why: "Glue is a serverless data integration service. It discovers, prepares, moves, and integrates data. It does not decide sign-in, and it does not replace the store that holds the files.",
    },
    {
      prompt: "A crawler finishes. What did it write?",
      options: [
        "A copy of every row, stored inside Glue",
        "Metadata in the Data Catalog: where the data is, and what shape it has",
        "An IAM policy",
        "A new AWS account",
      ],
      answerIndex: 1,
      why: "A crawler infers the schema and writes a table in the Data Catalog. That table is a description. The data stays in the original store.",
    },
    {
      prompt: "A job writes its output. Where is that data?",
      options: [
        "Inside Glue, which keeps the rows",
        "In the data store the job wrote to. The source is still in its own store",
        "In an IAM user's password",
        "Deleted, because the catalog replaced it",
      ],
      answerIndex: 1,
      why: "The catalog describes data. The job reads and writes the stores you chose. Glue does not become the database that holds the rows.",
    },
  ],
};

export const lessons: Record<ServiceId, Record<Dialect, Lesson>> = {
  iam: { "data-engineer": iamEngineer, general: iamGeneral },
  s3: { "data-engineer": s3Engineer, general: s3General },
  glue: { "data-engineer": glueEngineer, general: glueGeneral },
};
