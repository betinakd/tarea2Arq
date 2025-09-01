import { Request, Response, NextFunction } from 'express';
import { CraftService } from '../services/craftService';

const craftService = new CraftService();

export const listRecipes = async (req: Request, res: Response) => {
  const recipes = await craftService.getAllRecipes();
  res.json(recipes);
};

export const craftItem = async (req: Request, res: Response, next: NextFunction) => {
    const playerId = req.params.id;
    const { recipeId } = req.body;
    const player = await craftService.craft(playerId, recipeId);
    res.status(201).json({ message: "Player crafted successfully", player });
};

export const getLearnableRecipes = async (req: Request, res: Response) => {
  const playerId = req.params.id;
  const recipes = await craftService.getLearnableRecipes(playerId);
  res.status(200).json(recipes);
};

