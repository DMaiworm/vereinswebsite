# Backlog – SG Hünstetten Vereinswebsite

| ID | Titel | Status | Bereich |
|----|-------|--------|---------|
| [S-001](S-001-design-theme-konsolidierung.md) | Design-Theme-Konsolidierung: designBlau.ts & designHell.ts | done | lib/, Layouts |
| [S-002](S-002-hell-design-komponenten-baukasten.md) | Hell-Design Komponenten-Baukasten (StatsBar, TeamRow, Hero, CTA, InfoBox) | done | components/shared/sections/ |
| [S-003](S-003-ballsport-komponenten-audit.md) | Ballsport Komponenten-Audit: Tischtennis & Fußball | done | app/(dept)/tischtennis/, app/(dept)/fussball/, components/fussball/, components/tischtennis/ |
| [S-004](S-004-kurs-unterseiten-baukasten.md) | Kurs-Unterseiten Komponenten-Baukasten (KursHero, InfoGrid, Trainer, CTA, Bento, Konzept) | done | components/shared/sections/, 11× app/ |
| [S-005](S-005-kinderturnen.md) | Kinderturnen: Abteilungsseite + 4 Kurs-Unterseiten (Früh übt sich I+II, Kids in Bewegung, Grundschulturnen) | done | app/kinderturnen/, 4× app/, components/kinderturnen/ |
| [S-006](S-006-vereinsseiten-konsistenz.md) | Vereinsseiten Design-Konsistenz: CSS-Klassen, Imports und Nav-Links auf allen 5 Vereinsseiten vereinheitlichen | done | app/impressum/, app/vorstand/, app/mitgliedschaft/, app/geschichte/, app/sponsoren/, lib/ |
| [S-007](S-007-tailwind-v4-migration.md) | Tailwind-v4-Migration: CDN-Boilerplate aus allen 25 Layouts entfernen, lib/design*.ts löschen | done | 25× app/*/layout.tsx, app/globals.css, app/layout.tsx, lib/ |
| [S-008](S-008-css-vereinfachung.md) | CSS-Vereinfachung: Font-Alias-Collapse + Route Group `(dept)` für zentrales Hell-Thema | done | app/globals.css, app/(dept)/, 24× layout.tsx |
| [S-009](S-009-abteilungen-bereich-klubhaus.md) | Abteilungen-Bereich in der Klubhaus-App: CRUD für Abteilung, Teams & Trainer mit RLS | ready | Klubhaus-App, Supabase Auth, RLS |
| [S-010](S-010-db-schema-audit-erweiterung.md) | DB-Schema-Audit & Erweiterung: fehlende Verein/Team/Trainer-Felder in Supabase + api.ts | ready | Supabase DB, Edge Functions, lib/api.ts |
| [S-011](S-011-webapi-v1-migration.md) | Website-API-Migration auf `public-*` v1-Contract: Envelope, camelCase, `?club=`/`?id=`, Markdown, Fundgrube → public-lostfound | done | lib/api.ts, app/layout.tsx, ~30× page.tsx, app/(dept)/fundgrube/ |
| [S-012](S-012-topnav-konsolidierung.md) | TopNav-Konsolidierung: toter CTA-Button, falsches Kurs-Dropdown, fehlende Mobile-Nav, toter Code (JFVNav) | done | components/shared/layout/BaseNav.tsx, ~27× page.tsx |
| [S-013](S-013-topnav-dropdown-regression.md) | TopNav-Regression: Abteilungs- und Kurs-Dropdown vermischt statt getrennt, Wortmarke kollidiert mit umbrechendem departmentLabel | superseded (siehe S-014) | components/shared/layout/BaseNav.tsx |
| [S-014](S-014-topnav-neuausrichtung.md) | TopNav-Neuausrichtung: ein globales Abteilungen-Dropdown, Kurse direkt inline in der Nav (Overflow-Dropdown erst ab 5 Kursen), keine Intrapage-Deko auf Kurs-Unterseiten | review | components/shared/layout/BaseNav.tsx, 15× app/(dept)/*/page.tsx |
| [S-015](S-015-mobile-hero-headline-clipping.md) | Mobile: Hero-Headlines abgeschnitten statt umgebrochen (Gesundheitssport, Kinderturnen, Sponsoren, JFV, Vorstand) | ready | components/shared/sections/AbteilungHero.tsx, 5× app/(dept)/*/page.tsx |
| [S-016](S-016-mobile-card-grid-overflow.md) | Mobile: 2-spaltige Karten-Grids erzwingen horizontalen Overflow (Fußball-/Tischtennis-Trainerstab, Kinderturnen-Kursplan-Badges) | ready | components/fussball/StaffSection.tsx, components/tischtennis/TrainerSection.tsx, app/(dept)/kinderturnen/page.tsx |
| [S-017](S-017-kids-in-bewegung-section-overlap.md) | Mobile: Gruppen-Überschriften überlappen Hero/Infokarten auf Kids-in-Bewegung | ready | app/(dept)/kids-in-bewegung/page.tsx |
| [S-018](S-018-sponsorband-mobile-logo-clipping.md) | Mobile: SponsorBand schneidet zweites Partner-Logo ab (sitewide, ~30 Seiten) | ready | components/shared/layout/SponsorBand.tsx |

## Epic WEB-06: Die Website kommt aus dem KlubHaus

Geführt im KlubHaus-Repo (`docs/stories/epic-website-aus-dem-klubhaus.md`, S-1388 bis S-1392), damit es nur einen Stand gibt.
Es schließt S-010 ab und setzt S-009 fort. Bis es fertig ist, beginnt hier nichts Neues.
