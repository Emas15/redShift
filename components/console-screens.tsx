import type { ReactNode } from "react";

type Identity = "user" | "group" | "role" | null;

export type LabPicture = {
  identity: Identity;
  rawCreated: boolean;
  cleanCreated: boolean;
  rawPublic: boolean;
  cleanPublic: boolean;
};

const iamNav = ["Dashboard", "User groups", "Users", "Roles", "Policies", "Identity providers"];
const s3Nav = ["Buckets", "Access points", "Storage Lens", "Block Public Access"];
const glueNav = ["Databases", "Tables", "Crawlers", "ETL jobs", "Triggers", "Workflows"];

export function IamScreens({ identity }: { identity: Identity }) {
  const hasRole = identity === "role";
  return (
    <div className="console-flow">
      <Screen
        service="IAM"
        section="Access management"
        nav={iamNav}
        active="Roles"
        crumb="IAM  /  Roles"
        title="Roles"
        step="1 of 4 · Open Roles"
        note="Start on the role list. It stays empty until you create GlueRole."
        action={<span className="console-primary">Create role</span>}
      >
        <p className="console-info">A role is an identity that AWS services can assume. It has no password.</p>
        <table className="console-table">
          <thead>
            <tr>
              <th>Role name</th>
              <th>Trusted entity</th>
              <th>Last activity</th>
            </tr>
          </thead>
          <tbody>
            {hasRole ? (
              <tr>
                <td className="is-link">GlueRole</td>
                <td>AWS service: glue</td>
                <td>Now</td>
              </tr>
            ) : (
              <tr>
                <td colSpan={3} className="is-empty">
                  No roles
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Screen>
      <FlowArrow />
      <Screen
        service="IAM"
        section="Access management"
        nav={iamNav}
        active="Roles"
        crumb="IAM  /  Roles  /  Create role"
        title="Select trusted entity"
        step="2 of 4 · Choose who can assume it"
        note="Trusted entity type is AWS service. Use case is Glue, so the job can assume this role."
      >
        <Steps labels={["Trusted entity", "Permissions", "Name, review"]} current={0} />
        <p className="console-label">Trusted entity type</p>
        <div className="console-choice is-on">
          <strong>AWS service</strong>
          <span>Allow AWS services to perform actions in this account.</span>
        </div>
        <div className="console-choice">
          <strong>AWS account</strong>
          <span>Allow entities in other AWS accounts to perform actions.</span>
        </div>
        <div className="console-choice">
          <strong>Custom trust policy</strong>
          <span>Create a custom trust policy to enable others to perform actions.</span>
        </div>
        <p className="console-label">Use case</p>
        <div className="console-field">Glue</div>
        <div className="console-actions">
          <span className="console-primary">Next</span>
        </div>
      </Screen>
      <FlowArrow />
      <Screen
        service="IAM"
        section="Access management"
        nav={iamNav}
        active="Roles"
        crumb="IAM  /  Roles  /  Create role"
        title="Add permissions"
        step="3 of 4 · Attach a policy"
        note="Check AWSGlueServiceRole. That policy lets the job run and write its logs."
      >
        <Steps labels={["Trusted entity", "Permissions", "Name, review"]} current={1} />
        <p className="console-label">Permissions policies</p>
        <div className="console-field is-search">Filter policies · glue</div>
        <table className="console-table">
          <thead>
            <tr>
              <th />
              <th>Policy name</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="console-tick" aria-hidden="true" />
              </td>
              <td>AWSGlueServiceRole</td>
              <td>AWS managed</td>
            </tr>
            <tr>
              <td />
              <td>AmazonS3ReadOnlyAccess</td>
              <td>AWS managed</td>
            </tr>
          </tbody>
        </table>
        <div className="console-actions">
          <span className="console-ghost">Previous</span>
          <span className="console-primary">Next</span>
        </div>
      </Screen>
      <FlowArrow />
      <Screen
        service="IAM"
        section="Access management"
        nav={iamNav}
        active="Roles"
        crumb="IAM  /  Roles  /  Create role"
        title="Name, review, and create"
        step="4 of 4 · Name the role"
        note="Name it GlueRole, check the trust and the policy, then create it."
      >
        <Steps labels={["Trusted entity", "Permissions", "Name, review"]} current={2} />
        <p className="console-label">Role name</p>
        <div className="console-field">GlueRole</div>
        <p className="console-label">Trusted entity</p>
        <div className="console-field">glue.amazonaws.com</div>
        <p className="console-label">Permissions</p>
        <div className="console-field">AWSGlueServiceRole</div>
        <div className="console-actions">
          <span className="console-ghost">Previous</span>
          <span className="console-primary">Create role</span>
        </div>
      </Screen>
    </div>
  );
}

export function S3Screens({ picture }: { picture: LabPicture }) {
  const rows = [
    picture.rawCreated
      ? { name: "raw-data", access: picture.rawPublic ? "Public" : "Bucket and objects not public" }
      : null,
    picture.cleanCreated
      ? { name: "clean-data", access: picture.cleanPublic ? "Public" : "Bucket and objects not public" }
      : null,
  ].filter((row) => row !== null);
  const blocked = !picture.rawPublic;

  return (
    <div className="console-flow">
      <Screen
        service="S3"
        section="Storage"
        nav={s3Nav}
        active="Buckets"
        crumb="S3  /  Buckets"
        title="Buckets"
        step="1 of 4 · Open Buckets"
        note="This list is every bucket. Choose Create bucket when you need raw-data or clean-data."
        action={<span className="console-primary">Create bucket</span>}
      >
        <table className="console-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>AWS Region</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="is-empty">
                  No buckets
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.name}>
                  <td className="is-link">{row.name}</td>
                  <td>US East (N. Virginia) us-east-1</td>
                  <td className={row.access === "Public" ? "is-bad" : undefined}>{row.access}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Screen>
      <FlowArrow />
      <Screen
        service="S3"
        section="Storage"
        nav={s3Nav}
        active="Buckets"
        crumb="S3  /  Buckets  /  Create bucket"
        title="Create bucket"
        step="2 of 4 · Name the bucket"
        note="Set the bucket name and the Region. The Region cannot be changed later."
      >
        <p className="console-section">General configuration</p>
        <p className="console-label">Bucket name</p>
        <div className="console-field">raw-data</div>
        <p className="console-hint">The name must be unique across all existing bucket names in Amazon S3.</p>
        <p className="console-label">AWS Region</p>
        <div className="console-field">US East (N. Virginia) us-east-1</div>
        <p className="console-hint">The Region cannot be changed after the bucket is created.</p>
      </Screen>
      <FlowArrow />
      <Screen
        service="S3"
        section="Storage"
        nav={s3Nav}
        active="Buckets"
        crumb="S3  /  Buckets  /  Create bucket"
        title="Object Ownership"
        step="3 of 4 · Leave ACLs off"
        note="Keep ACLs disabled. Bucket owner enforced means the bucket owner owns every object."
      >
        <p className="console-section">Object Ownership</p>
        <div className="console-choice is-on">
          <strong>ACLs disabled (recommended)</strong>
          <span>Bucket owner enforced. The bucket owner owns every object.</span>
        </div>
        <div className="console-choice">
          <strong>ACLs enabled</strong>
          <span>Bucket owner preferred, or object writer.</span>
        </div>
      </Screen>
      <FlowArrow />
      <Screen
        service="S3"
        section="Storage"
        nav={s3Nav}
        active="Buckets"
        crumb="S3  /  Buckets  /  Create bucket"
        title="Block Public Access"
        step="4 of 4 · Keep the bucket private"
        note="Leave Block all public access on, including the four settings under it. Turning it off makes the bucket public."
      >
        <p className="console-section">Block Public Access settings for this bucket</p>
        <p className="console-info">Public access is granted to buckets and objects through access control lists, bucket policies, or both.</p>
        <label className="console-check">
          <input type="checkbox" checked={blocked} readOnly tabIndex={-1} />
          <span>Block all public access</span>
        </label>
        <ul className="console-subchecks">
          <li>Block public access to buckets and objects granted through new access control lists (ACLs)</li>
          <li>Block public access to buckets and objects granted through any access control lists (ACLs)</li>
          <li>Block public access to buckets and objects granted through new public bucket or access point policies</li>
          <li>Block public and cross-account access to buckets and objects through any public bucket or access point policies</li>
        </ul>
        <div className="console-actions">
          <span className="console-ghost">Cancel</span>
          <span className="console-primary">Create bucket</span>
        </div>
      </Screen>
    </div>
  );
}

export function GlueScreens({ picture }: { picture: LabPicture }) {
  const role = picture.identity === "role" ? "GlueRole" : "Select a role";
  return (
    <div className="console-flow">
      <Screen
        service="Glue"
        section="ETL"
        nav={glueNav}
        active="ETL jobs"
        crumb="AWS Glue  /  ETL jobs"
        title="ETL jobs"
        step="1 of 4 · Open ETL jobs"
        note="clean-sales is the job for this lab. Open it, or create it if it is not in the list."
        action={<span className="console-primary">Create job</span>}
      >
        <table className="console-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="is-link">clean-sales</td>
              <td>Spark</td>
              <td>Not running</td>
            </tr>
          </tbody>
        </table>
      </Screen>
      <FlowArrow />
      <Screen
        service="Glue"
        section="ETL"
        nav={glueNav}
        active="ETL jobs"
        crumb="AWS Glue  /  ETL jobs  /  Create job"
        title="Create job"
        step="2 of 4 · Pick the script editor"
        note="Visual ETL is a canvas. This lab uses the script editor."
      >
        <div className="console-choice">
          <strong>Visual ETL</strong>
          <span>Drag sources, transforms, and targets onto a canvas.</span>
        </div>
        <div className="console-choice is-on">
          <strong>Script editor</strong>
          <span>Write a Spark script. This lab uses the script.</span>
        </div>
        <div className="console-actions">
          <span className="console-primary">Create</span>
        </div>
      </Screen>
      <FlowArrow />
      <Screen
        service="Glue"
        section="ETL"
        nav={glueNav}
        active="ETL jobs"
        crumb="AWS Glue  /  Jobs  /  clean-sales"
        title="Script"
        step="3 of 4 · Read the script"
        note="It reads raw-data, drops rows with an empty amount, and writes parquet to clean-data."
      >
        <div className="console-tabs">
          <span className="is-on">Script</span>
          <span>Job details</span>
          <span>Runs</span>
        </div>
        <div className="console-editor">
          <span>sales = spark.read.csv(&quot;s3://raw-data/sales.csv&quot;, header=True)</span>
          <span>clean = sales.na.drop(subset=[&quot;amount&quot;])</span>
          <span>clean.write.mode(&quot;overwrite&quot;).parquet(&quot;s3://clean-data/sales/&quot;)</span>
        </div>
        <div className="console-actions">
          <span className="console-primary">Run</span>
          <span className="console-ghost">Save</span>
        </div>
      </Screen>
      <FlowArrow />
      <Screen
        service="Glue"
        section="ETL"
        nav={glueNav}
        active="ETL jobs"
        crumb="AWS Glue  /  Jobs  /  clean-sales"
        title="Job details"
        step="4 of 4 · Attach the role"
        note="Set the IAM role to GlueRole. Without that role, Run returns AccessDenied."
      >
        <div className="console-tabs">
          <span>Script</span>
          <span className="is-on">Job details</span>
          <span>Runs</span>
        </div>
        <p className="console-label">Name</p>
        <div className="console-field">clean-sales</div>
        <p className="console-label">IAM role</p>
        <div className="console-field">{role}</div>
        <p className="console-label">Type</p>
        <div className="console-field">Spark</div>
        <p className="console-label">Language</p>
        <div className="console-field">Python</div>
        <p className="console-label">Glue version</p>
        <div className="console-field">Glue 4.0</div>
      </Screen>
    </div>
  );
}

function Screen({
  service,
  section,
  nav,
  active,
  crumb,
  title,
  step,
  note,
  action,
  children,
}: {
  service: string;
  section: string;
  nav: string[];
  active: string;
  crumb: string;
  title: string;
  step: string;
  note: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="console-shot">
      <header className="shot-caption">
        <h2>{step}</h2>
        <p>{note}</p>
      </header>
      <article className="console-screen" aria-label={`${service} console, ${title}`}>
      <header className="console-top">
        <strong>{service}</strong>
        <span className="console-search">Search</span>
        <span className="console-region">N. Virginia</span>
      </header>
      <div className="console-body">
        <div className="console-nav">
          <p>{section}</p>
          <ul>
            {nav.map((item) => (
              <li key={item} className={item === active ? "is-active" : undefined}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="console-main">
          <p className="console-crumb">{crumb}</p>
          <div className="console-heading">
            <h3>{title}</h3>
            {action}
          </div>
          {children}
        </div>
      </div>
    </article>
    </div>
  );
}

function Steps({ labels, current }: { labels: string[]; current: number }) {
  return (
    <ol className="console-steps">
      {labels.map((label, index) => (
        <li key={label} className={index === current ? "is-current" : index < current ? "is-done" : undefined}>
          <span>{index + 1}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}

function FlowArrow() {
  return (
    <div className="flow-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 28">
        <path className="lab-dash" d="M12 2 V18" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M5 16 L12 26 L19 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
