import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
        tags: z.array(z.string()).optional(),
        project: z.string().optional(),
        lang: z.enum(['es', 'en']).default('es'),
	}),
});

const projects = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string(),
        tags: z.array(z.string()),
        link: z.string().optional(),
        repo: z.string().optional(),
        logo: z.string().optional(),
        logoDark: z.string().optional(),
        order: z.number().optional(),
        /** Shown on the home page; everything else lives on /projects. */
        featured: z.boolean().default(false),
        date: z.coerce.date(),
        lang: z.enum(['es', 'en']).default('es'),
    })
});

const certifications = defineCollection({
    type: 'data',
    schema: z.object({
        name: z.string(),
        /** Brand the credential is grouped under (e.g. Meta). */
        issuer: z.string(),
        /** Platform that delivered it, when not the issuer (e.g. Coursera). */
        via: z.string().optional(),
        /** Official level; ranks credentials inside one issuer. */
        tier: z.enum(['foundational', 'associate', 'professional', 'specialty', 'expert']).optional(),
        /** Ordered program of levels (e.g. Fortinet NSE 1 → 2 → 3). */
        track: z.object({
            id: z.string(),
            name: z.string(),
            step: z.number().int().positive(),
        }).optional(),
        image: z.string(),
        url: z.string().url(),
        date: z.coerce.date(),
        expires: z.coerce.date().optional(),
        credentialId: z.string().optional(),
        earlyAdopter: z.boolean().default(false),
        /** 'course': a platform program certificate (e.g. Coursera), not an exam-based certification. */
        kind: z.enum(['certification', 'course']).default('certification'),
    })
});

export const collections = { blog, projects, certifications };
