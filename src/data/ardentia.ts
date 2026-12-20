// Résidence Ardentia : source unique des appartements de Meuse.
// Le premier écran (/ardentia/) et la visite (/ardentia/visite/) lisent tous les deux ce fichier :
// statuts, prix, compteurs et prix plancher sont calculés ici, une seule fois.
import { formaterNombre } from './nombres';

export type Statut = 'disponible' | 'réservé' | 'vendu';
export type Position = 'A1' | 'A2' | 'A3' | 'A4';

export interface Lot {
  /** 0 = rez-de-chaussée, 3 = dernier étage. */
  niveau: number;
  /** A1 et A2 donnent sur la rue, A3 et A4 sur le jardin. */
  pos: Position;
  /** Numéro affiché : A2.1 = deuxième étage, premier appartement. */
  id: string;
  statut: Statut;
  vue: 'rue' | 'jardin';
  prix: number;
}

export const RESIDENCE = {
  nom: 'Ardentia',
  ville: 'Liège, Belgique',
  batiments: ['Meuse', 'Ourthe', 'Vesdre'],
  habitable: 75.5,
  terrasse: 9.7,
  chambres: 2,
} as const;

// Prix : une base par niveau, plus un supplément selon la position sur le palier.
export const ARD_BASE = [239000, 249000, 259000, 269000];
export const ARD_POS: Record<Position, number> = { A1: 0, A2: 2000, A3: 4000, A4: 6000 };
export const prixOf = (lot: { niveau: number; pos: Position }): number => ARD_BASE[lot.niveau] + (ARD_POS[lot.pos] ?? 0);

// Statuts par niveau, dans l'ordre A1, A2, A3, A4.
const STATUTS: Statut[][] = [
  ['disponible', 'vendu', 'disponible', 'vendu'],
  ['disponible', 'disponible', 'disponible', 'réservé'],
  ['disponible', 'disponible', 'vendu', 'disponible'],
  ['disponible', 'réservé', 'disponible', 'disponible'],
];
const POSITIONS: Position[] = ['A1', 'A2', 'A3', 'A4'];

export const LOTS: Lot[] = STATUTS.flatMap((ligne, niveau) =>
  ligne.map((statut, i) => {
    const pos = POSITIONS[i];
    return { niveau, pos, id: `A${niveau}.${i + 1}`, statut, vue: i < 2 ? 'rue' : 'jardin', prix: prixOf({ niveau, pos }) };
  }),
);

export function compter(lots: Lot[] = LOTS) {
  const nombre = (s: Statut) => lots.filter((l) => l.statut === s).length;
  return { disponibles: nombre('disponible'), reserves: nombre('réservé'), vendus: nombre('vendu'), total: lots.length };
}

/** Prix du moins cher des appartements disponibles. null quand plus aucun appartement n'est disponible. */
export function prixPlancher(lots: Lot[] = LOTS): number | null {
  const prix = lots.filter((l) => l.statut === 'disponible').map((l) => l.prix);
  return prix.length ? Math.min(...prix) : null;
}

/** « 239 000 € », avec des espaces insécables. */
export const euros = (n: number): string => `${formaterNombre(n)} €`;
/** « 75,5 m² » */
export const metres = (n: number): string => `${formaterNombre(n, Number.isInteger(n) ? 0 : 1)} m²`;

export const nomNiveau = (niveau: number): string => (niveau === 0 ? 'Rez-de-chaussée' : `R+${niveau}`);
export const LIBELLE_STATUT: Record<Statut, string> = { disponible: 'Disponible', réservé: 'Réservé', vendu: 'Vendu' };

/** Adresse d'un état de la visite, placée après le # de /ardentia/. */
export const ancreNiveau = (niveau: number): string => `niveau-${niveau}`;
export const ancreLot = (lot: Lot): string => `lot-${lot.niveau}-${POSITIONS.indexOf(lot.pos) + 1}`;
export const ancrePiece = (lot: Lot, piece = 'sejour'): string => `piece-${lot.niveau}-${POSITIONS.indexOf(lot.pos) + 1}-${piece}`;

/** Appartement ouvert par « Visite 360° » tant que le visiteur n'a rien choisi. */
export const LOT_TEMOIN = LOTS.find((l) => l.id === 'A2.1')!;

/** Ce que reçoit la visite : les mêmes appartements, avec leur prix déjà calculé. */
export const donneesVisite = {
  lots: LOTS,
  habitable: RESIDENCE.habitable,
  terrasse: RESIDENCE.terrasse,
  chambres: RESIDENCE.chambres,
};
