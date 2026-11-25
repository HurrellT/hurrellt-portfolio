import { getCollection } from "astro:content";
import type { Locale } from "./i18n";

export function entrySlug(id: string): string {
  return id.replace(/^es\//, "");
}

export async function getLocalizedEntries<Collection extends "projects" | "personalProjects" | "jobs">(
  collection: Collection,
  locale: Locale,
) {
  const entries = await getCollection(collection);
  const ids = new Set(entries.map(({ id }) => id));

  return entries.filter(({ id }) => {
    const isSpanish = id.startsWith("es/");
    const alternateId = isSpanish ? entrySlug(id) : `es/${id}`;
    if (!ids.has(alternateId)) {
      throw new Error(`Missing translation in ${collection}: ${alternateId}`);
    }
    return isSpanish === (locale === "es");
  });
}

export async function getProjectPaths(locale: Locale) {
  const [projects, personalProjects] = await Promise.all([
    getLocalizedEntries("projects", locale),
    getLocalizedEntries("personalProjects", locale),
  ]);

  return [...projects, ...personalProjects].map((project) => ({
    params: { id: entrySlug(project.id) },
    props: { project },
  }));
}
