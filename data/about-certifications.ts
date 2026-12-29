export type AboutCertificationMeta = {
  id: string;
  image: string;
  width: number;
  height: number;
};

/** Metadata no traducible de los diplomas (el número de CI está tapado en las imágenes). Más reciente primero. */
export const aboutCertificationsMeta: AboutCertificationMeta[] = [
  {
    id: 'tester-profesional',
    image: '/certifications/ces-tester-profesional-2026.jpg',
    width: 1286,
    height: 909,
  },
  {
    id: 'tester',
    image: '/certifications/ces-tester-de-software-2024.jpg',
    width: 1286,
    height: 909,
  },
];

export function getAboutCertificationMeta(id: string): AboutCertificationMeta | undefined {
  return aboutCertificationsMeta.find((c) => c.id === id);
}
