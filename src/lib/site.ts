export const person = {
  name: "Simeon Siaka",
  shortName: "Simeon",
  role: "Cloud infrastructure & DevOps engineer",
  location: "Nigeria",
  email: "simeonvault@gmail.com",
  linkedin: "https://www.linkedin.com/in/simeon-siaka-8a8367312/",
  github: "https://github.com/simeonprimordial",
};

export const siteDescription =
  "Simeon Siaka is a cloud infrastructure and DevOps engineer in Nigeria. AWS architecture, Terraform, Linux, containers, secure CI/CD, and documented case studies.";

export function url(path = ""): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const clean = path.replace(/^\//, "");
  return clean ? `${base}/${clean}` : `${base}/`;
}

export const roleLens = [
  { key: "all", label: "All" },
  { key: "cloud", label: "Cloud infrastructure" },
  { key: "devops", label: "DevOps" },
  { key: "security", label: "Cloud security" },
  { key: "support", label: "Cloud support" },
  { key: "networking", label: "Networking" },
  { key: "sec", label: "Security" },
] as const;

export const skillChips: { label: string; roles: string[] }[] = [
  { label: "AWS", roles: ["cloud", "devops", "security", "support"] },
  { label: "Terraform", roles: ["cloud", "devops"] },
  { label: "AWS SAM", roles: ["cloud", "devops"] },
  { label: "Docker", roles: ["devops", "cloud"] },
  { label: "Linux", roles: ["support", "devops", "cloud"] },
  { label: "GitHub Actions", roles: ["devops", "security"] },
  { label: "IAM", roles: ["security", "cloud", "support"] },
  { label: "OIDC", roles: ["security", "devops"] },
  { label: "VPC", roles: ["cloud", "security", "support"] },
  { label: "CloudWatch", roles: ["support", "devops", "cloud"] },
];
