import { VEREIN } from './verein'

/** Rollenadressen der Abteilungen. Wer hier fehlt, landet beim Vorstand. */
export const POSTFACH: Record<string, string> = {
  badminton: 'badminton@sg-huenstetten.de',
  tischtennis: 'tischtennis@sg-huenstetten.de',
  leichtathletik: 'leichtathletik@sg-huenstetten.de',
  lauftreff: 'lauftreff@sg-huenstetten.de',
}

export function mailHref(betreff: string, postfach?: string, text?: string) {
  const an = (postfach && POSTFACH[postfach]) || VEREIN.email
  const teile = [`subject=${encodeURIComponent(betreff)}`]
  if (text) teile.push(`body=${encodeURIComponent(text)}`)
  return `mailto:${an}?${teile.join('&')}`
}

/** Der eine Weg zur Schnupperstunde. Alle Knöpfe „Ich will es ausprobieren“ laufen hierüber. */
export function probetrainingHref(angebot: string, postfach?: string) {
  return mailHref(
    `Probetraining: ${angebot}`,
    postfach,
    `Hallo,\n\nich möchte ${angebot} ausprobieren.\n\nMein Name:\nMein Wunschtermin:\n\nViele Grüße`,
  )
}
