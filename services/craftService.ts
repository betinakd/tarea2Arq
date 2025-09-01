import { InMemoryRecipeRepository } from '../repositories/recipeRepository';
import { InMemoryPlayerRepository } from '../repositories/playerRepository';
import { Recipe } from '../repositories/recipeRepository';
import { ApiError } from '../utils/ApiError';
import { PlayerService } from './playerService';

export class CraftService {
    private recipeRepo = InMemoryRecipeRepository.getInstance();
    private playerService = new PlayerService();

    async getAllRecipes() {
        return this.recipeRepo.getAllRecipes();
    }

    async craft(playerId: string, recipeId: string) {
        const player = await this.playerService.getPlayer(playerId);
        if (!player) throw new ApiError(404, 'Player not found');
        const recipe = (await this.recipeRepo.getAllRecipes()).find(r => r.id === recipeId);
        if (!recipe) throw new ApiError(404, 'Recipe not found');
        for (const mat of recipe.materials) {
            const invItem = player.inventory.find(i => i.name === mat.itemId);
            if (!invItem || invItem.quantity < mat.quantity) {
                throw new ApiError(400, 'Not enough materials');
            }
        }
        for (const mat of recipe.materials) {
            const invItem = player.inventory.find(i => i.name === mat.itemId);
            if (invItem) invItem.quantity -= mat.quantity;
        }
        const resultItem = player.inventory.find(i => i.name === recipe.result.itemId);
        if (resultItem) {
            resultItem.quantity += recipe.result.quantity;
        } else {
            player.inventory.push({ id: recipe.result.itemId, name: recipe.result.itemId, quantity: recipe.result.quantity });
        }
        player.experience += recipe.experienceGain;
        await this.playerService.updatePlayer(playerId, player);
        return player;
    }

    async getLearnableRecipes(playerId: string): Promise<Recipe[]> {
        const player = await this.playerService.getPlayer(playerId);
        if (!player) throw new ApiError(404, 'Player not found');
        return player.learnableRecipes;
    }
}
