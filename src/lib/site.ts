/** Contact channels, in one place: Hero, the closing "Hablemos" block, footer and JSON-LD read from here. */
export const site = {
    email: 'victor.adrian.ruiz.espindola@gmail.com',
    linkedin: 'https://www.linkedin.com/in/itzli',
    github: 'https://github.com/fedhinen',
    cv: '/cv.pdf',
} as const;

/** Short form of a URL for display: drops protocol and "www.". */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
