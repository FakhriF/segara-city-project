import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const newsCollection = defineCollection({
  loader: glob({ base: "./src/content/news", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.string(),
      category: z.enum([
        "Pelabuhan & Maritim",
        "Infrastruktur",
        "Transportasi",
        "Pemerintahan",
        "Ekonomi",
        "Tata Kota",
        "Lingkungan",
        "Sosial",
        "Bencana",
      ]),
      source: z
        .enum([
          "Diskominfo Segara",
          "The Segara Post",
          "Radar Segara",
          "Liputan Gabungan",
        ])
        .default("Liputan Gabungan"),
      summary: z.string(),
      tags: z.array(z.string()).optional(),
      image: image().optional(),
      isHeadline: z.boolean().default(false),
    }),
});

export const collections = {
  news: newsCollection,
};
