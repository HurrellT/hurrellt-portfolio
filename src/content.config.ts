import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    img: z.string(),
    description: z.string(),
    link: z.string().url(),
    sourcecode: z.string().url(),
    linkAvailable: z.boolean(),
    sourcecodeAvailable: z.boolean(),
  }),
});

const personalProjects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/personalProjects" }),
  schema: z.object({
    title: z.string(),
    img: z.string(),
    description: z.string(),
    link: z.string().url(),
    sourcecode: z.string().url(),
    linkAvailable: z.boolean(),
    sourcecodeAvailable: z.boolean(),
    gallery: z.object({
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      initialImage: z.string().optional(),
      images: z.array(z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string(),
      })).nonempty(),
    }).optional(),
  }),
});

const jobs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/jobs" }),
  schema: z.object({
    name: z.string(),
  }),
});

export const collections = { projects, jobs, personalProjects };
