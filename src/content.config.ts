import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string().max(30),
    description: z.string().max(100),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).max(5),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string().max(30),
    description: z.string().max(100),
    repository: z.url(),
    tags: z.array(z.string()).max(5),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({
    base: "./src/content/pages",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string().max(30),
    description: z.string().max(100),
  }),
});

export const collections = { blog, projects, pages };
