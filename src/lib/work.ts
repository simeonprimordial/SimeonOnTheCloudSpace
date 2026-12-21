import { getCollection, type CollectionEntry } from "astro:content";

export type Work = CollectionEntry<"work">;

export async function getWork(): Promise<Work[]> {
  const all = await getCollection("work");
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const dataLabel: Record<Work["data"]["data"], string> = {
  own: "Built and verified",
  documented: "Architecture study",
};

export const smaller = [
  {
    title: "Highly available web application",
    roles: ["cloud", "devops"],
    text: "Replaced a single EC2 instance with Terraform, an Application Load Balancer, a launch template, health checks, and an Auto Scaling Group.",
    stack: "Terraform, ALB, EC2, Auto Scaling",
    repo: "https://github.com/simeonprimordial/highly-available-web-app-terraform",
  },
  {
    title: "FinTrust NLB Docker service",
    roles: ["devops", "cloud"],
    text: "A containerized Flask service behind a Network Load Balancer, with Auto Scaling replacing unhealthy instances.",
    stack: "Docker, Terraform, Python, NLB",
    repo: "https://github.com/simeonprimordial/fintrust-nlb-docker",
  },
  {
    title: "Static website with CloudFront",
    roles: ["cloud", "support"],
    text: "Static content in Amazon S3, delivered through CloudFront, with IAM kept to the paths the site actually needs.",
    stack: "S3, CloudFront, IAM",
    repo: "https://github.com/simeonprimordial/aws-static-website-cloudfront",
  },
  {
    title: "EC2 Apache web server",
    roles: ["support", "cloud"],
    text: "Provisioned an EC2 instance, locked down the security group, and automated Apache installation on Linux.",
    stack: "EC2, Linux, Apache, Security groups",
    repo: "https://github.com/simeonprimordial/aws-ec2-apache-webserver",
  },
  {
    title: "WordPress on Amazon Lightsail",
    roles: ["support", "cloud"],
    text: "A WordPress workload on Lightsail with a static IP, Linux administration, snapshots, and HTTPS.",
    stack: "Lightsail, WordPress, Linux, DNS",
    repo: "https://github.com/simeonprimordial/aws-wordpress-lightsail",
  },
  {
    title: "Lagos Law Firm document storage",
    roles: ["security", "cloud"],
    text: "Encrypted S3 document storage with lifecycle rules and presigned access instead of a public bucket.",
    stack: "S3, IAM, Encryption, Lifecycle",
    repo: "https://github.com/simeonprimordial/lagos-lawfirm-s3-dms",
  },
  {
    title: "AWS 80 Projects Challenge",
    roles: ["cloud", "devops", "support"],
    text: "The index for the hands-on AWS builds: compute, networking, containers, serverless, CI/CD, security, and observability.",
    stack: "AWS, Terraform, SAM, Docker, CI/CD",
    repo: "https://github.com/simeonprimordial/AWS80ProjectsChallenge",
  },
];
