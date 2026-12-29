import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const roles = z.enum(["cloud", "devops", "security", "support", "networking", "sec"]);

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    result: z.string(),
    description: z.string(),
    kind: z.string(),
    data: z.enum(["own", "documented"]),
    dataNote: z.string(),
    stack: z.array(z.string()),
    repo: z.string().url(),
    order: z.number(),
    featured: z.boolean().default(true),
    accent: z.enum(["cobalt", "tangerine", "emerald", "vermilion", "butter"]),
    roles: z.array(roles),
    stats: z.array(
      z.object({
        value: z.number(),
        label: z.string(),
        prefix: z.string().default(""),
        suffix: z.string().default(""),
        decimals: z.number().default(0),
      }),
    ),
    pipeline: z.array(z.object({ name: z.string(), detail: z.string() })),
  }),
});

export const collections = { work };
