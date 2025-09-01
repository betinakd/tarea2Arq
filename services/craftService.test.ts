import { CraftService } from './craftService';
import { PlayerService } from './playerService';

describe('CraftService', () => {
  let craftService: CraftService;
  let playerService: PlayerService;
  let playerId: string;

  beforeEach(async () => {
    craftService = new CraftService();
    playerService = new PlayerService();
    const player = await playerService.createPlayer({
      name: 'Ash',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [
        { id: 'Madera de Roble', name: 'Madera de Roble', quantity: 10 }
      ]
    } as any);
    playerId = player.id;
  });

  it('should craft an item if player has enough materials', async () => {
    const recipes = await craftService.getAllRecipes();
    const recipe = recipes[0];
    const player = await craftService.craft(playerId, recipe.id);
    expect(player.inventory.find(i => i.name === recipe.result.itemId)).toBeDefined();
  });
});
