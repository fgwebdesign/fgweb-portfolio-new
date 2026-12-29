export type ProductMeta = {
  id: string;
  image: string;
  url: string;
  /** Captura plana (sin mockup): se enmarca con borde fino */
  bordered?: boolean;
  /** Relación de aspecto del recuadro, por defecto 4/3 */
  aspect?: string;
};

/** Metadata no traducible (imágenes, URLs) */
export const productsMeta: ProductMeta[] = [
  {
    id: 'matchly',
    image: '/products/matchlyproduct.png',
    url: 'https://www.matchlysports.com/',
  },
  {
    id: 'mesway',
    image: '/products/mesway-reportes.png',
    url: 'https://mesway.app/',
    bordered: true,
    aspect: '1432 / 933',
  },
];

export function getProductMeta(id: string): ProductMeta | undefined {
  return productsMeta.find((p) => p.id === id);
}
