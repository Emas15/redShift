import type { Copy, Dialect, ServiceId } from "./types";

export const analogies: Record<ServiceId, Record<Dialect, Copy>> = {
  iam: {
    "data-engineer": {
      en: "In this pipeline Glue stands between Raw S3 and Clean S3. Glue is not a person, so it does not get a password. It assumes a role: a visitor pass that can read the raw bucket and write the clean bucket. The analyst can query. That same person does not get delete.",
      banglish:
        "Ei pipeline e Glue Raw S3 ar Clean S3 er majhe. Glue manush na, tai password pay na. Se ekta role assume kore: visitor pass, raw bucket porte pare, clean bucket e likhte pare. Analyst query korte pare. Delete er permission she pay na.",
    },
    general: {
      en: "Picture an office. Each person has an ID card. A team shares one set of door rules. The server room does not get a permanent employee. It gets a visitor pass for one visit. Glue is that visitor. The pass says which door opens.",
      banglish:
        "Ekta office bhabo. Shobar ID card ache. Ekta team ek set door rule share kore. Server room permanent employee pay na. Ekta visitor pass pay, ekta visit er jonno. Glue oi visitor. Pass e lekha thake kon door khulbe.",
    },
  },
  s3: {
    "data-engineer": {
      en: "Raw S3 is the shelf where sales.csv lands. Clean S3 is the shelf Athena reads. The file is an object. The path is the key. Athena does not keep its own copy of the file.",
      banglish:
        "Raw S3 holo shelf jekhane sales.csv name. Clean S3 holo shelf jekhan theke Athena pore. File ta ekta object. Path ta key. Athena nijer kache file er copy rakhe na.",
    },
    general: {
      en: "A bucket is a cabinet with a name. Block Public Access is the lock on the door. Athena does not put the papers in its own drawer. It opens the cabinet and reads the file.",
      banglish:
        "Bucket holo ekta named cabinet. Block Public Access holo door er tala. Athena kagoj nijer drawer e rakhe na. Cabinet khule file pore.",
    },
  },
  glue: {
    "data-engineer": {
      en: "Glue is the machine between the raw shelf and the clean shelf. You write the rule in the script: drop rows where amount is null. Glue runs that rule on Spark workers. It does not choose a fill value for you.",
      banglish:
        "Glue holo machine, raw shelf ar clean shelf er majhe. Tumi script e rule likho: amount null hole row drop koro. Glue oi rule Spark worker e chalae. Se nije theke fill value thik kore na.",
    },
    general: {
      en: "A washing machine does not pick the cycle. You set the mode, then the machine runs. Glue is the machine. The script is the mode. Null rows stay until your script drops them.",
      banglish:
        "Washing machine nije theke cycle pick kore na. Tumi mode set koro, tarpor machine chole. Glue oi machine. Script holo mode. Null row thake, jotokkhon tomar script drop na kore.",
    },
  },
};
