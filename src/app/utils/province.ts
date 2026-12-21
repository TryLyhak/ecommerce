// Provinces are SAVED in English ("Siem Reap"): the API checks addresses and delivery zones
// against that exact list (config/shop.php). Only the text shown on screen is translated.
// The translation key is made from the English name: "Siem Reap" -> "provinces.siem_reap".
export function provinceKey(name: string): string {
  return 'provinces.' + name.trim().toLowerCase().replace(/[^a-z]+/g, '_');
}
