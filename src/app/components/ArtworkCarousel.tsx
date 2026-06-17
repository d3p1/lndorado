/**
 * @description Carousel
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Improve component
 * @todo        Improve how language/translations are handled
 */
'use client'

import {useState} from 'react'

type Artwork = {
    title: string
    details: string
}

type ArtworkCarouselProps = {
    artworks: ReadonlyArray<Artwork>
}

export default function ArtworkCarousel({
    artworks,
}: Readonly<ArtworkCarouselProps>) {
    const [activeArtworkIndex, setActiveArtworkIndex] = useState(0)

    if (artworks.length === 0) {
        return null
    }

    const artwork = artworks[activeArtworkIndex]

    const updateActiveArtwork = (nextIndex: number) => {
        const wrappedIndex = (nextIndex + artworks.length) % artworks.length

        setActiveArtworkIndex(wrappedIndex)
    }

    return (
        <section className="artwork-carousel" aria-label="Artwork carousel">
            <article className="artwork-frame" aria-live="polite">
                <p className="artwork-frame__label">Image Placeholder</p>
                <h3 className="artwork-frame__title">{artwork.title}</h3>
                <p className="artwork-frame__details">{artwork.details}</p>
            </article>

            <div className="artwork-carousel__controls">
                <button
                    type="button"
                    className="artwork-carousel__button"
                    onClick={() => updateActiveArtwork(activeArtworkIndex - 1)}
                    aria-label="Show previous artwork"
                >
                    Previous
                </button>

                <p className="artwork-carousel__counter" aria-live="polite">
                    {String(activeArtworkIndex + 1).padStart(2, '0')} /{' '}
                    {String(artworks.length).padStart(2, '0')}
                </p>

                <button
                    type="button"
                    className="artwork-carousel__button"
                    onClick={() => updateActiveArtwork(activeArtworkIndex + 1)}
                    aria-label="Show next artwork"
                >
                    Next
                </button>
            </div>
        </section>
    )
}
