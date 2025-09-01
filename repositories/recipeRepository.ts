import crypto from 'crypto';

export interface Recipe {
  id: string;
  name: string;
  materials: { itemId: string; quantity: number }[];
  result: { itemId: string; quantity: number };
  experienceGain: number;
}

export interface RecipeRepository {
  getAllRecipes(): Promise<Recipe[]>;
}

export class InMemoryRecipeRepository implements RecipeRepository {
  private static instance: InMemoryRecipeRepository;
  private constructor() {}

  public static getInstance(): InMemoryRecipeRepository {
    if (!InMemoryRecipeRepository.instance) {
      InMemoryRecipeRepository.instance = new InMemoryRecipeRepository();
    }
    return InMemoryRecipeRepository.instance;
  }

  private recipes: Recipe[] = [
    {
      id: crypto.randomUUID(),
      name: 'Espada de Madera',
      materials: [{ itemId: 'Madera de Roble', quantity: 5 }],
      result: { itemId: 'Espada de Madera', quantity: 1 },
      experienceGain: 10,
    },
    {
      id: crypto.randomUUID(),
      name: 'Casco de Hierro',
      materials: [
        { itemId: 'Mineral de Hierro', quantity: 3 },
        { itemId: 'Piedra', quantity: 1 },
      ],
      result: { itemId: 'Casco de Hierro', quantity: 1 },
      experienceGain: 20,
    },
    {
      id: crypto.randomUUID(),
      name: 'Anillo de Gema',
      materials: [
        { itemId: 'Gema Rara', quantity: 1 },
        { itemId: 'Mineral de Cobre', quantity: 2 },
      ],
      result: { itemId: 'Anillo Mágico', quantity: 1 },
      experienceGain: 30,
    },
  ];

  async getAllRecipes(): Promise<Recipe[]> {
    return this.recipes;
  }
}
