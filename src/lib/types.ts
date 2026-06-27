// ──────────────────────────────────────────────
// WebFurn — Core Type Definitions
// ──────────────────────────────────────────────

/** Furniture product listing */
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  category: ProductCategory;
  description: string;
  dimensions: Dimensions;
  material: string;
  colorHex: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

export type ProductCategory =
  | "seating"
  | "tables"
  | "lighting"
  | "storage"
  | "decor"
  | "bedroom"
  | "outdoor";

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
  unit: "cm" | "in";
}

/** AI-generated interior design brief */
export interface AIDesignBrief {
  id: string;
  roomType: RoomType;
  style: DesignStyle;
  colorPalette: string[];
  summary: string;
  furnitureRecommendations: FurnitureRecommendation[];
  estimatedBudget: number;
  currency: string;
  moodKeywords: string[];
}

export type RoomType =
  | "living-room"
  | "bedroom"
  | "kitchen"
  | "dining-room"
  | "home-office"
  | "bathroom";

export type DesignStyle =
  | "modern-minimal"
  | "scandinavian"
  | "mid-century-modern"
  | "industrial"
  | "japandi"
  | "art-deco"
  | "coastal";

export interface FurnitureRecommendation {
  productId: string;
  placement: string;
  reason: string;
}

/** 3D room definition for React Three Fiber */
export interface Room3D {
  id: string;
  name: string;
  dimensions: RoomDimensions;
  cameraPosition: Vector3Tuple;
  cameraTarget: Vector3Tuple;
  objects: RoomObject[];
  ambientLightIntensity: number;
  directionalLightPosition: Vector3Tuple;
}

export type Vector3Tuple = [x: number, y: number, z: number];

export interface RoomDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface RoomObject {
  id: string;
  type: "box" | "cylinder" | "sphere" | "plane";
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  scale: Vector3Tuple;
  color: string;
  label?: string;
}

/** Navigation */
export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

/** Glass card intensity levels */
export type GlassIntensity = "light" | "medium" | "heavy";
