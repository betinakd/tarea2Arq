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
        const result = await this.recipeRepo.craftRecipe(playerId, recipeId);
        if (result == null) throw new ApiError(400, 'Crafting failed');
        return result;
    }

    async getLearnableRecipes(playerId: string): Promise<Recipe[]> {
        const player = await this.playerService.getPlayer(playerId);
        if (!player) throw new ApiError(404, 'Player not found');
        return player.learnableRecipes;
    }
}
