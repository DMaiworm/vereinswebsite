import type { Metadata } from 'next';
import { Inter, Lexend, Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { fetchClubConfig } from '@/lib/api';

const inter   = Inter({ subsets: ['latin'], variable: '--font-inter' });
const lexend  = Lexend({ subsets: ['latin'], variable: '--font-lexend', weight: ['300','400','600','700','800','900'] });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', weight: ['300','400','500','600','700'] });

/** Kleine Auswahl der Material Symbols, erzeugt mit scripts/hole-symbole.mjs. */
const symbole = localFont({ src: './fonts/symbole.woff2', variable: '--font-symbole', display: 'block' });

/** Die Vorschau gehört nicht in Suchmaschinen. Erst der Bau für die echte Adresse setzt NEXT_PUBLIC_INDEX=1. */
const ROBOTS = process.env.NEXT_PUBLIC_INDEX === '1' ? undefined : { index: false, follow: false };

export async function generateMetadata(): Promise<Metadata> {
  try {
    const config = await fetchClubConfig();
    return { title: config.name, description: `Offizielle Website des ${config.name}`, robots: ROBOTS };
  } catch {
    return { title: 'Vereinswebsite', robots: ROBOTS };
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let primary   = '#052856';
  let secondary = '#fde000';

  try {
    const config = await fetchClubConfig();
    primary   = config.colors.primary;
    secondary = config.colors.secondary;
  } catch {
    // Fallback-Farben bleiben aktiv
  }

  return (
    <html
      lang="de"
      className={`${inter.variable} ${lexend.variable} ${jakarta.variable} ${symbole.variable}`}
      suppressHydrationWarning
      style={{
        '--club-primary':   primary,
        '--club-secondary': secondary,
      } as React.CSSProperties}
    >
      <body className="antialiased">
        {children}
        <script dangerouslySetInnerHTML={{ __html: `document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('img').forEach(function(img){img.addEventListener('error',function(){this.classList.add('broken');this.src='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';});});});` }} />
      </body>
    </html>
  );
}
