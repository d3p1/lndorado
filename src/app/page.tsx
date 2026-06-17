/**
 * @description Page
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Create components for each section
 * @todo        Improve how language/translations are handled
 */
import ArtworkCarousel from './components/ArtworkCarousel'

const experienceItems = [
    'Placeholder Residency · Contemporary Atelier (2024)',
    'Placeholder Group Show · Northern Art House (2023)',
    'Placeholder Commission · Private Collection (2022)',
]

const artworkItems = [
    {
        title: 'Selected Work 01',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/1.jpeg',
        imageAlt: 'Selected artwork 01',
    },
    {
        title: 'Selected Work 02',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/2.jpeg',
        imageAlt: 'Selected artwork 02',
    },
    {
        title: 'Selected Work 03',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/3.jpeg',
        imageAlt: 'Selected artwork 03',
    },
    {
        title: 'Selected Work 04',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/4.jpeg',
        imageAlt: 'Selected artwork 04',
    },
    {
        title: 'Selected Work 05',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/5.jpeg',
        imageAlt: 'Selected artwork 05',
    },
    {
        title: 'Selected Work 06',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/6.jpeg',
        imageAlt: 'Selected artwork 06',
    },
    {
        title: 'Selected Work 07',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/7.jpeg',
        imageAlt: 'Selected artwork 07',
    },
    {
        title: 'Selected Work 08',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/8.jpeg',
        imageAlt: 'Selected artwork 08',
    },
    {
        title: 'Selected Work 09',
        details: 'Series study · 2025',
        imageSrc: '/lndorado/work/9.jpeg',
        imageAlt: 'Selected artwork 09',
    },
]

export default function Page() {
    return (
        <div className="portfolio-page">
            <main className="portfolio-grid">
                <section className="portfolio-panel portfolio-main">
                    <div className="portfolio-content-stack">
                        <section className="portfolio-panel profile-card">
                            <div className="profile-card__avatar" aria-hidden>
                                AP
                            </div>

                            <h1 className="profile-card__name">
                                Amelia Placeholder
                            </h1>

                            <p className="profile-card__bio">
                                Short bio placeholder: multidisciplinary artist
                                based in a fictional city, working between
                                painting, collage, and spatial composition.
                            </p>
                        </section>

                        <section className="portfolio-panel">
                            <h2 className="portfolio-section-title">
                                Experience
                            </h2>
                            <ul className="experience-list">
                                {experienceItems.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </section>

                        <article className="portfolio-content-block">
                            <h2>Artist Statement</h2>
                            <p>
                                Placeholder copy: describe the intent behind the
                                body of work, the recurring symbols, and the
                                emotional atmosphere the artist seeks to create.
                                Keep this area long-form so visitors can immerse
                                themselves in the concept.
                            </p>
                        </article>

                        <article className="portfolio-content-block">
                            <h2>Current Focus</h2>
                            <ul>
                                <li>
                                    Ongoing studio exploration in layered
                                    textures and tonal gradients.
                                </li>
                                <li>
                                    Placeholder collaboration with a curated art
                                    space.
                                </li>
                                <li>
                                    Preparation for a future site-specific
                                    installation.
                                </li>
                            </ul>
                        </article>
                    </div>
                </section>

                <aside className="portfolio-sidebar">
                    <ArtworkCarousel artworks={artworkItems} />
                </aside>
            </main>
        </div>
    )
}
