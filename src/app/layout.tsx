/**
 * @description Layout
 * @author      C. M. de Picciotto <d3p1@d3p1.dev> (https://d3p1.dev/)
 * @todo        Improve how language/translations are handled
 */
import type {Metadata} from 'next'
import {Outfit} from 'next/font/google'
import './globals.css'

const outfit = Outfit({
    variable: '--font-outfit',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'Laura Nicole Dorado',
    description: 'Laura Nicole Dorado, Profesora en Artes Visuales',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className={`${outfit.variable} antialiased`}>{children}</body>
        </html>
    )
}
