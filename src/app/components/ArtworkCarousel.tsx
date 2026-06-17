/**
 * @description Carousel
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Improve component
 * @todo        Improve how language/translations are handled
 */
'use client'

import {delayUntilRuntimeStage} from 'next/dist/server/app-render/dynamic-rendering'
import Image from 'next/image'
import {Autoplay, A11y} from 'swiper/modules'
import {Swiper, SwiperSlide} from 'swiper/react'
import 'swiper/css'

type Artwork = {
    title: string
    details: string
    imageSrc: string
    imageAlt: string
}

type ArtworkCarouselProps = {
    artworks: ReadonlyArray<Artwork>
}

export default function ArtworkCarousel({
    artworks,
}: Readonly<ArtworkCarouselProps>) {
    if (artworks.length === 0) {
        return null
    }

    return (
        <section
            className="portfolio-panel artwork-carousel"
            aria-label="Artwork carousel"
        >
            <Swiper
                className="artwork-carousel__swiper"
                modules={[Autoplay, A11y]}
                direction="vertical"
                slidesPerView={8}
                spaceBetween={40}
                loop={true}
                observer
                observeParents
                speed={2000}
                autoplay={{
                    delay: 100,
                }}
                a11y={{
                    enabled: true,
                    containerMessage: 'Artwork carousel',
                }}
            >
                {artworks.map((artwork) => (
                    <SwiperSlide
                        key={`${artwork.title}-${artwork.imageSrc}`}
                        className="artwork-carousel__slide"
                    >
                        <article className="artwork-frame" aria-live="polite">
                            <Image
                                src={artwork.imageSrc}
                                alt={artwork.imageAlt}
                                width={400}
                                height={400}
                                sizes="400px"
                                className="artwork-frame__image"
                            />
                        </article>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}
