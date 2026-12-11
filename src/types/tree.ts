export type TreeShape = 'fin' | 'large' | 'haut';

export type TreeColor = 'vert-fonce' | 'vert-clair' | 'blanc' | 'vert-neige';

export type StarStyle = 'doree' | 'polaire' | 'rouge';

export type GarlandStyle = 'ruban-rouge' | 'perles-or' | 'lumineuse';

export type OrnamentStyle = 'dorees' | 'rouges' | 'multicolores' | 'givrees';

export type BackdropMode = 'clair' | 'nuit';

export type CategoryId = 'forme' | 'couleur' | 'etoile' | 'guirlandes' | 'boules';

export interface SvgPoint {
  x: number;
  y: number;
}

export interface PlacedStar {
  style: StarStyle;
  x: number;
  y: number;
}

export interface PlacedOrnament {
  id: string;
  style: OrnamentStyle;
  x: number;
  y: number;
  r: number;
  colorIndex: number;
}

export interface DrawnGarland {
  id: string;
  style: GarlandStyle;
  points: SvgPoint[];
}

export type ActiveTool =
  | { type: 'star'; style: StarStyle }
  | { type: 'ornament'; style: OrnamentStyle }
  | { type: 'garland'; style: GarlandStyle }
  | null;

export interface TreeShapeOption {
  id: TreeShape;
  label: string;
}

export interface TreeColorOption {
  id: TreeColor;
  label: string;
  primaryHex: string;
  hasSnow: boolean;
}

export interface StarOption {
  id: StarStyle;
  label: string;
  hex: string;
}

export interface GarlandOption {
  id: GarlandStyle;
  label: string;
  hex: string;
}

export interface OrnamentOption {
  id: OrnamentStyle;
  label: string;
  colors: string[];
}

export const TREE_SHAPES: TreeShapeOption[] = [
  { id: 'fin', label: 'Fin' },
  { id: 'large', label: 'Large' },
  { id: 'haut', label: 'Haut' },
];

export const TREE_COLORS: TreeColorOption[] = [
  { id: 'vert-fonce', label: 'Vert foncé', primaryHex: '#2F5E25', hasSnow: false },
  { id: 'vert-clair', label: 'Vert clair', primaryHex: '#5A9A49', hasSnow: false },
  { id: 'blanc', label: 'Blanc', primaryHex: '#FFFFFF', hasSnow: false },
  { id: 'vert-neige', label: 'Enneigé', primaryHex: '#2F5E25', hasSnow: true },
];

export const STAR_OPTIONS: StarOption[] = [
  { id: 'doree', label: 'Étoile dorée', hex: '#F4B22A' },
  { id: 'polaire', label: 'Étoile polaire', hex: '#F9D356' },
  { id: 'rouge', label: 'Étoile rouge', hex: '#DF5135' },
];

export const GARLAND_OPTIONS: GarlandOption[] = [
  { id: 'ruban-rouge', label: 'Ruban rouge', hex: '#DF5135' },
  { id: 'perles-or', label: 'Perles or', hex: '#F4B22A' },
  { id: 'lumineuse', label: 'Guirlande lumineuse', hex: '#FFE175' },
];

export const ORNAMENT_OPTIONS: OrnamentOption[] = [
  { id: 'dorees', label: 'Boules dorées', colors: ['#F5A623', '#F9C04E'] },
  { id: 'rouges', label: 'Boules rouges', colors: ['#DF5135', '#EC6D52'] },
  {
    id: 'multicolores',
    label: 'Boules multicolores',
    colors: ['#DF5135', '#F5A623', '#60AD92', '#F3D2C1'],
  },
  { id: 'givrees', label: 'Boules givrées', colors: ['#FFFFFF', '#CFE0EC'] },
];
