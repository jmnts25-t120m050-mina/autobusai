/**
 * Paverčia tekstą Firebase raktu: be draudžiamų simbolių ir neatsižvelgiant į raidžių dydį.
 * Ta pati logika pakartota database.rules.json – keisti reikia abi vietas.
 */
export function toKey(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('~', '~0')
    .replaceAll('.', '~1')
    .replaceAll('#', '~2')
    .replaceAll('$', '~3')
    .replaceAll('[', '~4')
    .replaceAll(']', '~5')
    .replaceAll('/', '~6');
}

/** Paieškai: mažosios raidės be diakritinių ženklų („Žirmūnai“ → „zirmunai“). */
export function toSearchable(text: string): string {
  return text.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
