import type { Copy, ServiceContent, ServiceId } from "./types";
import { serviceIds } from "./types";

export const services: Record<ServiceId, ServiceContent> = {
  iam: {
    id: "iam",
    name: "IAM",
    icon: "/icons/iam.svg",
    docUrl:
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    videoUrl: "https://www.youtube.com/watch?v=SXSqhTn2DuE",
    card: {
      en: "Who can do what on which resource.",
      banglish: "Ke, kon resource e, ki korte parbe.",
    },
    whatItIs: {
      en: "IAM is Identity and Access Management. It answers one question: who can do what on which resource.",
      banglish:
        "IAM mane Identity and Access Management. Ek line e: ke, kon resource e, ki kaj korte parbe.",
    },
    whatItDoes: {
      en: "Every request is checked before AWS lets it through. A person, an app, or a service such as Glue receives only the actions written in a policy.",
      banglish:
        "Prottek request age check hoy. Ekjon manush, ekta app, ba Glue er moto ekta service shudhu policy te lekha action gulo korte pare.",
    },
    breakdown: [
      {
        en: "User: a person or an app, with a password.",
        banglish: "User: ekjon manush ba ekta app, password soho.",
      },
      {
        en: "Group: a set of users who share the same permissions.",
        banglish: "Group: ek dol user, same permission share kore.",
      },
      {
        en: "Role: temporary permission a service assumes. No password is stored on the job.",
        banglish:
          "Role: temporary permission, ekta service assume kore. Job er upor password thake na.",
      },
      {
        en: "Policy: the JSON rule that allows or denies one action on one resource.",
        banglish:
          "Policy: JSON rule. Ekta action, ekta resource e, allow naki deny.",
      },
    ],
    example: {
      en: "A data analyst may query with Athena and read objects in S3. The same person is not given s3:DeleteObject.",
      banglish:
        "Ekjon data analyst Athena diye query korte pare ar S3 theke object porte pare. Shei manush ke s3:DeleteObject dewa hoy na.",
    },
    lifecycle: [
      {
        en: "A person or a service asks to touch a resource.",
        banglish: "Ekjon manush ba ekta service ekta resource e haat dite chay.",
      },
      {
        en: "IAM finds the identity, a user or a role.",
        banglish: "IAM identity khuje: user naki role.",
      },
      {
        en: "IAM reads the policy for that action and that resource.",
        banglish: "IAM oi action ar oi resource er policy pore.",
      },
      {
        en: "The request is allowed, or AWS returns AccessDenied.",
        banglish: "Request allow hoy, na hole AWS AccessDenied ferot dey.",
      },
    ],
    bestPractice: {
      en: "Give only the permissions the task needs. That is least privilege. The root user stays locked with MFA, and it is not the identity you use for daily work.",
      banglish:
        "Jotota dorkar, shudhu toto permission dao. Eta least privilege. Root user MFA diye tule rakho, daily kajer identity na.",
    },
    costNote: {
      en: "IAM users, groups, roles, and policies have no separate charge.",
      banglish:
        "IAM user, group, role, ar policy er alada charge nai.",
    },
    quiz: {
      prompt: {
        en: "A Glue job must read raw S3 and write clean S3. What do you attach?",
        banglish:
          "Ekta Glue job ke raw S3 theke porte hobe ar clean S3 te likhte hobe. Tumi ki attach korbe?",
      },
      options: [
        { en: "IAM user", banglish: "IAM user" },
        { en: "IAM group", banglish: "IAM group" },
        { en: "IAM role", banglish: "IAM role" },
        { en: "Root user", banglish: "Root user" },
      ],
      answerIndex: 2,
      why: {
        en: "Glue is an AWS service, not a person. A role is temporary permission the service assumes. A user has a password, and a job should not carry one.",
        banglish:
          "Glue ekta AWS service, manush na. Role holo temporary permission, service ta assume kore. User er password thake, job er upor password boshe na.",
      },
    },
  },
  s3: {
    id: "s3",
    name: "S3",
    icon: "/icons/s3.svg",
    docUrl: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    videoUrl: "https://www.youtube.com/watch?v=e6w9LwZJFIA",
    card: {
      en: "Stores any file, and gives it back when you ask.",
      banglish: "File ta ashole je cabinet e thake.",
    },
    whatItIs: {
      en: "S3 is object storage. A bucket holds files. Each file is an object, and the path to that object is its key.",
      banglish:
        "S3 holo object storage. Bucket er vitor file thake. Prottek file ekta object, ar tar path holo key.",
    },
    whatItDoes: {
      en: "Programs put objects in and get them out by key. S3 is not a database, and it does not run SQL. Athena reads what S3 already stores.",
      banglish:
        "Program key diye object rakhe ar key diye object ane. S3 database na, SQL o chalae na. Athena shei data pore, ja S3 te age theke store ache.",
    },
    breakdown: [
      {
        en: "Bucket: the container. This lab uses raw-data and clean-data.",
        banglish: "Bucket: container. Ei lab e raw-data ar clean-data.",
      },
      {
        en: "Object: the file itself, such as sales.csv.",
        banglish: "Object: file ta, jemon sales.csv.",
      },
      {
        en: "Key: the address inside the bucket, such as sales/2026/12/sales.csv.",
        banglish:
          "Key: bucket er vitor address, jemon sales/2026/12/sales.csv.",
      },
      {
        en: "Block Public Access: the lock that keeps the bucket off the public internet.",
        banglish:
          "Block Public Access: tala, ja bucket ke public internet theke alada rakhe.",
      },
    ],
    example: {
      en: "A daily sales.csv lands in s3://raw-data/. A Glue job reads that object and writes a clean file to s3://clean-data/.",
      banglish:
        "Protidin sales.csv s3://raw-data/ te ashe. Glue job oi object pore ar clean file s3://clean-data/ te likhe.",
    },
    lifecycle: [
      {
        en: "You create a bucket and leave Block all public access on.",
        banglish: "Tumi bucket banao ar Block all public access on e rekhe dao.",
      },
      {
        en: "A file is uploaded and becomes an object.",
        banglish: "Ekta file upload hoy ar object hoye jay.",
      },
      {
        en: "S3 stores that object under its key.",
        banglish: "S3 oi object ta tar key er niche store kore.",
      },
      {
        en: "A later reader uses the same key to get the object back.",
        banglish: "Pore keu same key diye object ta ferot ane.",
      },
    ],
    bestPractice: {
      en: "Leave Block all public access turned on. A public raw bucket is how this data leaks.",
      banglish:
        "Block all public access on rekhe dao. Public raw bucket ei data leak er rasta.",
    },
    costNote: {
      en: "You pay for the storage you keep and the requests you make. Standard fits data you read often. The beginner mistake that costs trust, and sometimes money, is a public bucket, not the storage class.",
      banglish:
        "Tumi storage ar request er jonno porishodh koro. Standard shei data er jonno ja tumi pray pore. Beginner er mistake, ja trust ar kothao kothao taka khoroch kore, seta public bucket, storage class na.",
    },
    quiz: {
      prompt: {
        en: "Athena runs SQL over the sales data. Where is that data stored?",
        banglish: "Athena sales data er upor SQL chalae. Data ta store thake kothay?",
      },
      options: [
        { en: "Inside Athena", banglish: "Athena er vitor" },
        { en: "Inside the Glue job", banglish: "Glue job er vitor" },
        { en: "In an S3 bucket", banglish: "Ekta S3 bucket e" },
        { en: "Inside the IAM role", banglish: "IAM role er vitor" },
      ],
      answerIndex: 2,
      why: {
        en: "Athena does not store the dataset. It reads objects from S3 and returns rows.",
        banglish:
          "Athena dataset store kore na. Se S3 theke object pore ar row ferot dey.",
      },
    },
  },
  glue: {
    id: "glue",
    name: "Glue",
    icon: "/icons/glue.svg",
    docUrl: "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html",
    videoUrl: "https://www.youtube.com/watch?v=z0Owwd3u6Dw",
    card: {
      en: "Discovers data and can prepare it. No server to run.",
      banglish: "Je job tomar transform chalae.",
    },
    whatItIs: {
      en: "A Glue job is an ETL task. You write the Python or PySpark logic. Glue runs that logic for you.",
      banglish:
        "Glue job ekta ETL task. Tumi Python ba PySpark logic likho. Glue oi logic chalae.",
    },
    whatItDoes: {
      en: "Glue manages the Spark workers, reads from S3 with the job role, runs your script, and writes the result. It does not invent the business rule.",
      banglish:
        "Glue Spark worker manage kore, job role diye S3 theke pore, tomar script chalae, ar result likhe. Business rule se nije theke banay na.",
    },
    breakdown: [
      {
        en: "Job: the task you create in Glue.",
        banglish: "Job: Glue e je task tumi banao.",
      },
      {
        en: "Script: your logic, such as dropping null amounts.",
        banglish: "Script: tomar logic, jemon null amount drop kora.",
      },
      {
        en: "Role: how the job is allowed to touch S3.",
        banglish: "Role: job ta kivabe S3 te haat dite pare.",
      },
      {
        en: "Run: Glue starts workers, runs the script, then stops.",
        banglish: "Run: Glue worker start kore, script chalae, tarpor bondho hoy.",
      },
    ],
    example: {
      en: "sales.csv has a null amount. The script calls na.drop on amount and writes Parquet to the clean bucket.",
      banglish:
        "sales.csv te amount null. Script amount e na.drop call kore ar Parquet clean bucket e likhe.",
    },
    lifecycle: [
      {
        en: "The job starts and assumes its IAM role.",
        banglish: "Job start hoy ar tar IAM role assume kore.",
      },
      {
        en: "The role is allowed to read the raw bucket.",
        banglish: "Role raw bucket porte pare.",
      },
      {
        en: "Your script transforms the rows.",
        banglish: "Tomar script row gulo transform kore.",
      },
      {
        en: "The role is allowed to write the clean bucket.",
        banglish: "Role clean bucket e likhte pare.",
      },
    ],
    bestPractice: {
      en: "The job role reaches only the buckets that job uses.",
      banglish: "Job role shudhu shei bucket e jay, je bucket ei job use kore.",
    },
    costNote: {
      en: "You pay for the time the job's workers run. A job that scans a huge raw prefix costs more. Writing Parquet keeps later queries cheaper.",
      banglish:
        "Job er worker jotokkhon chole, toto time er jonno porishodh koro. Oggo raw prefix scan korle cost bare. Parquet likhle porer query shosta hoy.",
    },
    quiz: {
      prompt: {
        en: "A row has a null amount. Who decides whether to drop it or fill it?",
        banglish:
          "Ekta row te amount null. Ke thik kore drop korbe naki fill korbe?",
      },
      options: [
        {
          en: "Glue decides automatically",
          banglish: "Glue nije theke thik kore",
        },
        { en: "The IAM role decides", banglish: "IAM role thik kore" },
        {
          en: "You decide in the job script",
          banglish: "Tumi job script e thik koro",
        },
        {
          en: "S3 decides from the file type",
          banglish: "S3 file type dekhe thik kore",
        },
      ],
      answerIndex: 2,
      why: {
        en: "Glue runs the script and manages the workers. The business rule is yours. In this lab the script drops null amounts with na.drop.",
        banglish:
          "Glue script chalae ar worker manage kore. Business rule tomar. Ei lab er script null amount na.drop diye fele dey.",
      },
    },
  },
};

export function isServiceId(value: string): value is ServiceId {
  return serviceIds.includes(value as ServiceId);
}

export function copy(text: Copy, language: keyof Copy) {
  return text[language];
}
