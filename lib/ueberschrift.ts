/**
 * Teilt eine Überschrift für die farbige Hervorhebung: nach dem ersten Satz, sonst nach dem ersten Komma,
 * sonst vor den letzten `letzte` Wörtern.
 */
export function ueberschriftTeile(titel: string, letzte = 2): [string, string] {
  const satz = titel.indexOf('. ')
  const komma = titel.indexOf(', ')
  const schnitt = satz > 0 ? satz + 1 : komma > 0 ? komma + 1 : titel.split(' ').slice(0, -letzte).join(' ').length
  return [titel.slice(0, schnitt), titel.slice(schnitt).trim()]
}
