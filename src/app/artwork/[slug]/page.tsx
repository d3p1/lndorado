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
            <div className="artwork-detail-card">
                <Link href="/" className="artwork-detail-back-link">
                    ← Back to portfolio
                </Link>

                <div className="artwork-detail-image-wrap">
                    <Image
                        src={artwork.imageSrc}
                        alt={artwork.title}
                        width={1600}
                        height={2000}
                        sizes="(max-width: 960px) 100vw, 85vw"
                        className="artwork-detail-image"
                        priority
                    />
                </div>

                <section className="artwork-detail-info">
                    <h1>{artwork.title}</h1>
                    <ul>
                        <li>
                            <span>Details:</span> {artwork.details}
                        </li>
                        <li>
                            <span>Size:</span> {artwork.size}
                        </li>
                        <li>
                            <span>Year:</span> {artwork.year}
                        </li>
                    </ul>
                </section>
            </div>
        </main>
    )
}
