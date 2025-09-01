import { InMemoryRecipeRepository } from './recipeRepository';
import { InMemoryPlayerRepository } from './playerRepository';

describe('InMemoryRecipeRepository', () => {
  let repo: InMemoryRecipeRepository;
  let playerRepo: InMemoryPlayerRepository;

  beforeEach(() => {
    repo = InMemoryRecipeRepository.getInstance();
    playerRepo = InMemoryPlayerRepository.getInstance();
    // Limpiar datos para tests independientes
    (playerRepo as any).players = [];
  });

  it('should return the same instance (singleton)', () => {
    const repo1 = InMemoryRecipeRepository.getInstance();
    const repo2 = InMemoryRecipeRepository.getInstance();
    expect(repo1).toBe(repo2);
  });

  it('should get all recipes', async () => {
    const recipes = await repo.getAllRecipes();
    expect(recipes.length).toBeGreaterThan(0);
    expect(recipes[0]).toHaveProperty('id');
    expect(recipes[0]).toHaveProperty('name');
    expect(recipes[0]).toHaveProperty('materials');
    expect(recipes[0]).toHaveProperty('result');
  });

  it('should craft recipe successfully when player has materials', async () => {
    // Crear un player con materiales suficientes
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [
        { id: 'item-1', name: 'Madera de Roble', quantity: 10 }
      ],
      learnableRecipes: []
    });

    const recipes = await repo.getAllRecipes();
    const espadaRecipe = recipes.find(r => r.name === 'Espada de Madera')!;

    const result = await repo.craftRecipe(player.id, espadaRecipe.id);

    expect(result).toBeTruthy();
    expect(result!.experience).toBe(10); // experienceGain de la receta
    expect(result!.inventory.find(i => i.name === 'Espada de Madera')).toBeDefined();
    expect(result!.inventory.find(i => i.name === 'Madera de Roble')!.quantity).toBe(5); // 10 - 5 = 5
  });

  it('should return null when player does not exist', async () => {
    const recipes = await repo.getAllRecipes();
    const espadaRecipe = recipes.find(r => r.name === 'Espada de Madera')!;

    const result = await repo.craftRecipe('non-existent-id', espadaRecipe.id);
    expect(result).toBeNull();
  });

  it('should return null when recipe does not exist', async () => {
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const result = await repo.craftRecipe(player.id, 'non-existent-recipe-id');
    expect(result).toBeNull();
  });

  it('should return null when player does not have enough materials', async () => {
    // Crear un player con materiales insuficientes
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [
        { id: 'item-1', name: 'Madera de Roble', quantity: 2 } // Solo 2, pero necesita 5
      ],
      learnableRecipes: []
    });

    const recipes = await repo.getAllRecipes();
    const espadaRecipe = recipes.find(r => r.name === 'Espada de Madera')!;

    const result = await repo.craftRecipe(player.id, espadaRecipe.id);
    expect(result).toBeNull();
  });

  it('should handle multiple materials correctly', async () => {
    // Crear un player con todos los materiales para 'Casco de Hierro'
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [
        { id: 'item-1', name: 'Mineral de Hierro', quantity: 5 },
        { id: 'item-2', name: 'Piedra', quantity: 5 }
      ],
      learnableRecipes: []
    });

    const recipes = await repo.getAllRecipes();
    const cascoRecipe = recipes.find(r => r.name === 'Casco de Hierro')!;

    const result = await repo.craftRecipe(player.id, cascoRecipe.id);

    expect(result).toBeTruthy();
    expect(result!.experience).toBe(20);
    expect(result!.inventory.find(i => i.name === 'Casco de Hierro')).toBeDefined();
    expect(result!.inventory.find(i => i.name === 'Mineral de Hierro')!.quantity).toBe(2); // 5 - 3 = 2
    expect(result!.inventory.find(i => i.name === 'Piedra')!.quantity).toBe(4); // 5 - 1 = 4
  });
});
