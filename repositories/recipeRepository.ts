import crypto from 'crypto';
import { InMemoryPlayerRepository } from './playerRepository';
import { Player } from '../models/player';
import { InventoryItem } from '../models/inventoryItem';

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
  private constructor() { }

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
    {
      id: crypto.randomUUID(),
      name: 'Espada de Madera de Roble',
      materials: [
        { itemId: 'Madera de Roble', quantity: 1 },

      ],
      result: { itemId: 'Espada de Madera de Roble', quantity: 1 },
      experienceGain: 30,
    },
  ];

  async getAllRecipes(): Promise<Recipe[]> {
    return this.recipes;
  }

  async craftRecipe(playerId: string, recipeId: string): Promise<Player | null> {
    const player = await InMemoryPlayerRepository.getInstance().getPlayerById(playerId);
    if (!player) {
      return null;
    }

    const recipe = this.recipes.find(r => r.id === recipeId);
    if (!recipe) {
      return null;
    }

    for (const material of recipe.materials) {
      const inventoryItem = player.inventory.find(i => i.name === material.itemId);
      if (!inventoryItem || inventoryItem.quantity < material.quantity) {
        return null;
      }
    }

    for (const material of recipe.materials) {
      const inventoryItem = player.inventory.find(i => i.name === material.itemId);
      if (inventoryItem) {
        inventoryItem.quantity -= material.quantity;
      }
    }

    const newItem: InventoryItem = {
      id: crypto.randomUUID(),
      name: recipe.result.itemId,
      quantity: recipe.result.quantity,
    };

    player.experience += recipe.experienceGain;
    player.inventory.push(newItem);

    await InMemoryPlayerRepository.getInstance().updatePlayer(playerId, player);
    return player;
  }
}
