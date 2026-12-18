export const trustPolicy = `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "glue.amazonaws.com"
      },
      "Action": "sts:AssumeRole"
    }
  ]
}`;

export const dataPolicy = `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadRaw",
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::raw-data/*"
    },
    {
      "Sid": "WriteClean",
      "Effect": "Allow",
      "Action": ["s3:PutObject"],
      "Resource": "arn:aws:s3:::clean-data/*"
    },
    {
      "Sid": "ListBothBuckets",
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::raw-data",
        "arn:aws:s3:::clean-data"
      ]
    }
  ]
}`;

export const glueScript = `sales = spark.read.csv("s3://raw-data/sales.csv", header=True)
clean = sales.na.drop(subset=["amount"])
clean.write.mode("overwrite").parquet("s3://clean-data/sales/")`;

export const policyNote = {
  en: "A real Glue job also needs CloudWatch log permissions. The managed policy AWSGlueServiceRole covers logs. The policy above is the data permission, narrowed to two buckets. In a real account a bucket name must be globally unique, so you would add a suffix, for example raw-data-emtiaz.",
  banglish:
    "Real Glue job er CloudWatch log permission o lage. AWSGlueServiceRole managed policy log cover kore. Uporer policy ta data permission, shudhu dui bucket. Real account e bucket name globally unique hote hoy, tai raw-data-emtiaz er moto suffix dite hoy.",
};
