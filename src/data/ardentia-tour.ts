// Vue tournante de la résidence : suite d'images prises autour des trois bâtiments.
// g = grand format 16:9 (1280 × 720), p = format téléphone 4:3 (720 × 540), dans public/ardentia/tour/.
// « pas » est l'angle entre deux images. « boucle » vaut true quand le tour est complet (360°).
export const TOUR = {
  dossier: '/ardentia/tour/',
  images: 96,
  pas: 3.75,
  boucle: true,
};
