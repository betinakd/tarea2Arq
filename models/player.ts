import { Recipe } from "../repositories/recipeRepository.js";
import type { InventoryItem } from "./inventoryItem.js";
import type { Skills } from "./skills.js";

export interface Player
{
    id: string;
    name: string;
    level: number;
    experience: number;
    skills: Skills;
    inventory: InventoryItem[];
    createdAt: Date;
    learnableRecipes: Recipe[];
}