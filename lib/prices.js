// lib/prices.js
// ONE source of truth for every price shown in page text or schema.
// ⚠️ These are placeholders taken from your most-used blog ranges.
// Confirm every range with your plumbing partner before publishing.
// To change a price site-wide, edit it here only.

export const PRICES = {
  drainSnake:        '$150–$300',
  hydroJetting:      '$300–$600',
  sewerCamera:       '$200–$400',
  rootClearing:      '$350–$600',
  leakDetection:     '$200–$500',
  slabLeak:          '$300–$600',
  waterHeaterRepair: '$150–$400',
  tanklessRepair:    '$200–$600',
  waterHeaterTank:   '$700–$1,400',
  tankless:          '$1,500–$3,500',
  waterSoftener:     '$1,500–$3,500',
  burstPipe:         '$300–$800',
  pipeSingle:        '$200–$600',
  pipePartial:       '$1,500–$4,000',
  spotSewer:         '$500–$1,500',
  sewerReplace:      '$4,000–$12,000',
  trenchlessFull:    '$3,000–$8,000',
  repipeFull:        '$5,000–$15,000',
  remodelRough:      '$1,500–$4,000',
  kitchenRemodel:    '$1,000–$3,000',
  sumpReplace:       '$400–$900',
  sumpBackupCombo:   '$700–$1,400',
  toiletMinor:       '$75–$200',
  toiletReplace:     '$400–$800',
  faucetLabor:       '$150–$400',
  disposalRepair:    '$100–$250',
  disposalInstall:   '$250–$500',
  gasLineRepair:     '$150–$500',
  gasHookup:         '$200–$600',
  backflow:          '$75–$150',

  // ── Added for ServiceDetailClient.jsx ──
  toiletOverflow:       '$150–$350',
  sewerBackup:          '$300–$600',
  waterHeaterEmergency: '$200–$500',
  hiddenLeakRepair:     '$300–$800',
  mainLineClean:        '$300–$600',
  // Yearly cost of a steady leak, at the site's stated water rate of
  // roughly $0.007–$0.009 per gallon (8,760 gal/yr at 1 gal/hr).
  // Confirm the rate against City Utilities' current sheet.
  leakSmallYear:        '$60–$80',
  leakLargeYear:        '$600–$800',
}