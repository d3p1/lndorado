/**
 * @description Artworks
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Improve how language/translations are handled
 */
export const artworks = [
    {
        title: 'Fragmentos',
        details: 'Acrílico sobre papel',
        size: '50 x 75 cm',
        imageSrc: '/lndorado/artwork/1.jpeg',
        year: '2023',
    },
    {
        title: 'Resistencia',
        details: 'Punta seca',
        size: '15 x 10 cm',
        imageSrc: '/lndorado/artwork/2.jpeg',
        year: '2023',
    },
    {
        title: 'Sin título',
        details: 'Fibra sobre papel',
        size: '35 x 25 cm',
        imageSrc: '/lndorado/artwork/3.jpeg',
        year: '2025',
    },
    {
        title: 'Sin título',
        details: 'Acrílico sobre papel',
        size: '35 x 50 cm',
        imageSrc: '/lndorado/artwork/4.jpeg',
        year: '2023',
    },
    {
        title: 'El Observador',
        details: 'Taco perdido (xilografía) sobre papel',
        size: '20 x 20 cm',
        imageSrc: '/lndorado/artwork/5.jpeg',
        year: '2024',
    },
    {
        title: 'Parásito',
        details: 'Arte digital',
        size: '30 x 40 cm',
        imageSrc: '/lndorado/artwork/6.jpeg',
        year: '2024',
    },
    {
        title: 'Mutación',
        details: 'Arte digital',
        size: '40x 30 cm',
        imageSrc: '/lndorado/artwork/7.jpeg',
        year: '2024',
    },
    {
        title: 'Sin título',
        details: 'Fibra sobre papel',
        size: '35 x 25 cm',
        imageSrc: '/lndorado/artwork/8.jpeg',
        year: '2025',
    },
    {
        title: 'Sin título',
        details: 'Fibra sobre papel',
        size: '35 x 25 cm',
        imageSrc: '/lndorado/artwork/9.jpeg',
        year: '2025',
    },
]

export function getArtworkSlug(imageSrc: string): string {
    const imageName = imageSrc.split('/').pop() ?? ''

    return imageName.replace(/\.[^.]+$/, '')
}

export function getArtworkPath(imageSrc: string): string {
    return `/lndorado/artwork/${getArtworkSlug(imageSrc)}`
}

export function findArtworkBySlug(slug: string) {
    return artworks.find((artwork) => getArtworkSlug(artwork.imageSrc) === slug)
}
