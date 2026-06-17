'use client'

/**
 * @description Page
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Create components for each section
 * @todo        Improve how language/translations are handled
 */
import {type JSX, type MouseEvent, useState} from 'react'
import Image from 'next/image'
import ArtworkCarousel from './_components/ArtworkCarousel'
import {experience} from '@/app/_etc/experience'

type SectionKey = 'bio' | 'cv' | 'memoriaConceptual'

export default function Page() {
    const [activeSection, setActiveSection] = useState<SectionKey>('bio')
    const [activeTransitionKey, setActiveTransitionKey] = useState(0)

    const handleSectionLinkClick = (
        event: MouseEvent<HTMLAnchorElement>,
        section: SectionKey,
    ) => {
        event.preventDefault()
        setActiveSection(section)
        setActiveTransitionKey((currentKey) => currentKey + 1)
    }

    const renderActiveSection = (): JSX.Element => {
        if (activeSection === 'bio') {
            return (
                <section className="portfolio-panel profile-card" id="bio">
                    <h2 className="portfolio-section-title">Bio</h2>

                    <p className="profile-card__bio">
                        Nací en Buenos Aires, Argentina, el 10 de junio de 1993.
                        Crecí en Merlo, en la zona oeste de la provincia de
                        Buenos Aires, y actualmente vivo y trabajo en la Ciudad
                        Autónoma de Buenos Aires, Argentina. Desde muy chica
                        encontré en el dibujo una forma de expresar aquello que
                        muchas veces no podía poner en palabras. Con el tiempo,
                        esa práctica se transformó en una necesidad y en una
                        forma de comprender la realidad. Fue a través del arte
                        que descubrí una manera de pensar, investigar y
                        comunicar, encontrando en la producción visual un
                        espacio de exploración permanente.
                    </p>

                    <p className="profile-card__bio">
                        Soy Profesora de Artes Visuales egresada de la
                        Universidad Nacional de las Artes. Durante mi formación
                        me especialicé en grabado y arte impreso y me desempeñé
                        como ayudante de cátedra en la materia Grabado y Arte
                        Impreso de la misma institución. Complementé mi
                        formación mediante el Seminario de Dibujo Contemporáneo
                        del Centro Cultural Borges (2021), el Taller de
                        Xilografía Experimental de la Escuela de Arte Gráfico de
                        Buenos Aires (2022), el Seminario de Arte Impreso
                        Contemporáneo del Centro de Edición (2023) y el Taller
                        de Libro de Artista de Proyecto'ace (2024). En 2025
                        participé de la residencia para artistas visuales
                        Territorio e Imagen en el Centro Cultural Haroldo Conti,
                        coordinada por Eduardo Molinari y Graciela Hasper.
                    </p>

                    <p className="profile-card__bio">
                        Mi participación en espacios de circulación y difusión
                        artística vinculados al grabado y al arte impreso, como
                        la Feria de Arte Impreso Presión (2025), me permitió
                        compartir mi producción con otros artistas y públicos,
                        enriqueciendo mi práctica a través del intercambio de
                        experiencias y perspectivas dentro del campo de las
                        artes visuales.
                    </p>

                    <p className="profile-card__bio">
                        Mi trabajo ha sido exhibido en muestras colectivas como
                        Imágenes en tránsito en la Casa de la Cultura de Merlo
                        (2023), Pensamientos Intrusivos en el Centro Cultural
                        Recoleta (2024) e Invasión Invisible en el Centro
                        Cultural Borges (2025). Actualmente me desempeño como
                        docente de Artes Visuales en escuelas públicas de nivel
                        primario de la Ciudad Autónoma de Buenos Aires y
                        continúo desarrollando proyectos artísticos centrados en
                        el grabado, el arte impreso, el dibujo y la pintura.
                    </p>
                </section>
            )
        }

        if (activeSection === 'cv') {
            return (
                <section className="portfolio-panel" id="cv">
                    <h2 className="portfolio-section-title text-center">CV</h2>
                    {experience.map((item, index) => (
                        <div key={index} className="experience-list">
                            <h3 className="font-bold py-4">{item.title}</h3>
                            <ul>
                                {item.items.map((exp, i) => (
                                    <li
                                        key={`${item.title}-${exp.year}-${i}`}
                                        className="opacity-50"
                                    >
                                        <span className="font-bold">
                                            {exp.year}
                                        </span>{' '}
                                        - {exp.description}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>
            )
        }

        return (
            <article className="portfolio-content-block" id="memoriaConceptual">
                <h2 className="text-center">Memoria Conceptual</h2>
                <p>
                    Mi producción artística se desarrolla principalmente en el
                    campo del grabado y el arte impreso, utilizando técnicas
                    como aguafuerte, aguatinta, punta seca y xilografía. También
                    trabajo con el dibujo, la pintura y, ocasionalmente, el arte
                    digital, explorando las posibilidades expresivas de cada
                    lenguaje y las relaciones que pueden establecerse entre
                    ellos.
                </p>

                <p>
                    El eje central de mi trabajo está vinculado a la salud
                    mental y a los procesos psicológicos que atraviesan la
                    experiencia humana. Mi interés por estas temáticas surge
                    tanto de experiencias personales relacionadas con la
                    ansiedad como de mi acercamiento al ámbito de la salud
                    mental a partir de mi trabajo administrativo en una
                    institución neuropsiquiátrica. A través de mis obras abordo
                    cuestiones vinculadas a la ansiedad, el trastorno obsesivo
                    compulsivo, la incertidumbre y la repetición, buscando
                    reflexionar sobre las formas en que las personas
                    experimentan su mundo interior.
                </p>

                <p>
                    Mi proceso creativo parte de la observación y la
                    reinterpretación de experiencias propias y ajenas. El
                    grabado ocupa un lugar central en mi práctica debido a sus
                    procesos de huella, repetición y transformación, mientras
                    que el dibujo, la pintura y el arte digital funcionan como
                    espacios complementarios de exploración. A través de mi
                    producción busco construir imágenes que inviten a
                    reflexionar sobre la vulnerabilidad emocional, la memoria y
                    la identidad.
                </p>
            </article>
        )
    }

    return (
        <div className="portfolio-page">
            <main className="portfolio-grid">
                <section className="portfolio-main">
                    <div className="flex-col items-center justify-center">
                        <Image
                            src={'/lndorado/profile.png'}
                            alt="Laura Nicole Dorado"
                            width={200}
                            height={200}
                            className="profile-card__avatar mx-auto"
                        />

                        <h1 className="profile-card__name text-center">
                            Laura Nicole Dorado
                        </h1>

                        <nav
                            className="portfolio-section-nav"
                            aria-label="Portfolio sections"
                        >
                            <a
                                href="#bio"
                                className={`portfolio-section-nav__link ${
                                    activeSection === 'bio'
                                        ? 'portfolio-section-nav__link--active'
                                        : ''
                                }`}
                                onClick={(event) =>
                                    handleSectionLinkClick(event, 'bio')
                                }
                            >
                                Bio
                            </a>

                            <a
                                href="#cv"
                                className={`portfolio-section-nav__link ${
                                    activeSection === 'cv'
                                        ? 'portfolio-section-nav__link--active'
                                        : ''
                                }`}
                                onClick={(event) =>
                                    handleSectionLinkClick(event, 'cv')
                                }
                            >
                                CV
                            </a>

                            <a
                                href="#memoriaConceptual"
                                className={`portfolio-section-nav__link ${
                                    activeSection === 'memoriaConceptual'
                                        ? 'portfolio-section-nav__link--active'
                                        : ''
                                }`}
                                onClick={(event) =>
                                    handleSectionLinkClick(
                                        event,
                                        'memoriaConceptual',
                                    )
                                }
                            >
                                Memoria Conceptual
                            </a>
                        </nav>
                    </div>

                    <div
                        key={activeTransitionKey}
                        className="portfolio-content-stack portfolio-content-stack--fade-in"
                    >
                        {renderActiveSection()}
                    </div>
                </section>

                <aside className="portfolio-sidebar">
                    <ArtworkCarousel />
                </aside>
            </main>
        </div>
    )
}
