export interface Ingredient {
  id: string;
  name: string;
  unitPrice: number; // Price per unit
  quantity: number; // Quantity needed
  unit: string; // e.g., 'grams', 'ml', 'pcs'
}

export interface ProductState {
  id?: string; // Optional ID if it's a saved menu being edited
  name: string; // Menu name
  ingredients: Ingredient[];
  wastePercentage: number;
  profitMargin: number;
  monthlyTarget: number;
  lastModified?: number;
}

export interface SavedMenu extends ProductState {
  id: string;
  lastModified: number;
  calculatedPrice: number;
  calculatedCost: number;
  calculatedProfit: number;
}

export interface AIAnalysisResult {
  recipeSuggestion: string;
  targetAudience: string;
  locationStrategy: string;
  profitMarginPotential: string;
}

export interface User {
  name: string;
  email: string;
  photoUrl: string;
}

// Helper types for the context
export type ProductContextType = {
  user: User | null;
  login: () => void;
  logout: () => void;
  
  state: ProductState;
  savedMenus: SavedMenu[];
  
  // Actions
  setName: (name: string) => void;
  addIngredient: (ingredient: Omit<Ingredient, 'id'>) => void;
  removeIngredient: (id: string) => void;
  updateIngredient: (id: string, field: keyof Ingredient, value: string | number) => void;
  setWastePercentage: (val: number) => void;
  setProfitMargin: (val: number) => void;
  setMonthlyTarget: (val: number) => void;
  
  // Storage Actions
  saveCurrentMenu: () => void;
  loadMenu: (id: string) => void;
  deleteMenu: (id: string) => void;
  createNewMenu: () => void;

  calculations: {
    baseCost: number;
    costWithWaste: number;
    sellingPrice: number;
    netProfit: number;
  };
};