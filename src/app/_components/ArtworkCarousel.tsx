/**
 * @description Carousel
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Improve component
 * @todo        Improve how language/translations are handled
 */
'use client'

import Image from 'next/image'
import {Autoplay, A11y} from 'swiper/modules'
import {Swiper, SwiperSlide} from 'swiper/react'
import 'swiper/css'
import {artworks, getArtworkPath} from '../_etc/artwork'

export default function ArtworkCarousel() {
    if (artworks.length === 0) {
        return null
    }

    return (
        <section className="artwork-carousel" aria-label="Artwork carousel">
            <Swiper
                className="artwork-carousel__swiper"
                modules={[Autoplay, A11y]}
                direction="vertical"
                slidesPerView={7}
                spaceBetween={40}
                loop={true}
                watchSlidesProgress={true}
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
                        <a
                            href={getArtworkPath(artwork.imageSrc)}
                            className="artwork-frame"
                            aria-label={`View ${artwork.title}`}
                        >
                            <article aria-live="polite">
                                <Image
                                    src={artwork.imageSrc}
                                    alt={artwork.title}
                                    width={400}
                                    height={400}
                                    sizes="400px"
                                    className="artwork-frame__image"
                                />
                            </article>
                        </a>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}
