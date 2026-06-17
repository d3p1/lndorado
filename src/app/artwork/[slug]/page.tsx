/**
 * @description Artwork detail page
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Improve how language/translations are handled
 */
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {artworks, findArtworkBySlug, getArtworkSlug} from '@/app/_etc/artwork'

type PageProps = {
    params: Promise<{
        slug: string
    }>
}

export function generateStaticParams() {
    return artworks.map((artwork) => ({
        slug: getArtworkSlug(artwork.imageSrc),
    }))
}

export default async function ArtworkDetailPage({params}: PageProps) {
    const {slug} = await params
    const artwork = findArtworkBySlug(slug)

    if (!artwork) {
        notFound()
    }

    return (
        <main className="artwork-detail-page">
            <div className="artwork-detail-shell">
                <Link href="/" className="artwork-detail-back-link">
                    ← Back to portfolio
                </Link>

                <article className="artwork-detail-card">
                    <div className="artwork-detail-image-wrap">
                        <Image
                            src={artwork.imageSrc}
                            alt={artwork.title}
                            width={1600}
                            height={2000}
                            sizes="(max-width: 960px) 100vw, 70vw"
                            className="artwork-detail-image"
                            priority
                        />
                    </div>

                    <section
                        className="artwork-detail-info"
                        aria-labelledby="artwork-detail-title"
                    >
                        <p className="artwork-detail-eyebrow">Artwork</p>
                        <h1 id="artwork-detail-title">{artwork.title}</h1>

                        <dl className="artwork-detail-meta-list">
                            <div className="artwork-detail-meta-row">
                                <dt>Details</dt>
                                <dd>{artwork.details}</dd>
                            </div>
                            <div className="artwork-detail-meta-row">
                                <dt>Size</dt>
                                <dd>{artwork.size}</dd>
                            </div>
                            <div className="artwork-detail-meta-row">
                                <dt>Year</dt>
                                <dd>{artwork.year}</dd>
                            </div>
                        </dl>
                    </section>
                </article>
            </div>
        </main>
    )
}
