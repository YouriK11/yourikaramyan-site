// Vue tournante de la résidence : suite d'images prises autour des trois bâtiments, sur fond blanc.
// La position des étiquettes Meuse, Ourthe et Vesdre image par image est dans ardentia-reperes.json.
// g = grand format 16:9 (1280 × 720), p = format téléphone 4:3 (720 × 540), dans public/ardentia/tour/.
// « pas » est l'angle entre deux images. « boucle » vaut true quand le tour est complet (360°).
export const TOUR = {
  dossier: '/ardentia/tour/',
  images: 192,
  pas: 1.875,
  boucle: true,
};
