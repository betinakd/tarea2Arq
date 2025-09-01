import { InMemoryResourceRepository } from './resourceRepository';
import { InMemoryPlayerRepository } from './playerRepository';

describe('InMemoryResourceRepository', () => {
  let repo: InMemoryResourceRepository;
  let playerRepo: InMemoryPlayerRepository;

  beforeEach(() => {
    repo = InMemoryResourceRepository.getInstance();
    playerRepo = InMemoryPlayerRepository.getInstance();
    // Limpiar datos para tests independientes
    (playerRepo as any).players = [];
  });

  it('should return the same instance (singleton)', () => {
    const repo1 = InMemoryResourceRepository.getInstance();
    const repo2 = InMemoryResourceRepository.getInstance();
    expect(repo1).toBe(repo2);
  });

  it('should get all locations', async () => {
    const locations = await repo.getAllLocations();
    expect(locations).toHaveLength(3);
    expect(locations[0].name).toBe('Bosque');
    expect(locations[1].name).toBe('Mina');
    expect(locations[2].name).toBe('Cantera');
  });

  it('should gather resources and add to player inventory', async () => {
    // Crear un player primero
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    // Obtener ubicación del bosque
    const locations = await repo.getAllLocations();
    const bosque = locations.find(l => l.name === 'Bosque')!;

    // Gather resources
    const updatedPlayer = await repo.gatherResource(player.id, bosque);

    expect(updatedPlayer).toBeTruthy();
    expect(updatedPlayer!.inventory).toHaveLength(3); // Bosque tiene 3 recursos
    expect(updatedPlayer!.inventory.find(i => i.name === 'Madera de Roble')).toBeDefined();
    expect(updatedPlayer!.inventory.find(i => i.name === 'Madera de Pino')).toBeDefined();
    expect(updatedPlayer!.inventory.find(i => i.name === 'Arce Raro')).toBeDefined();
  });

  it('should return null for non-existent player', async () => {
    const locations = await repo.getAllLocations();
    const bosque = locations.find(l => l.name === 'Bosque')!;

    const result = await repo.gatherResource('non-existent-id', bosque);
    expect(result).toBeNull();
  });

  it('should return null for non-existent location', async () => {
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const fakeLocation = { name: 'Fake Location', type: 'Test', resources: [] };
    const result = await repo.gatherResource(player.id, fakeLocation);
    expect(result).toBeNull();
  });

  it('should increase quantity when gathering same resource again', async () => {
    // Crear un player
    const player = await playerRepo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const locations = await repo.getAllLocations();
    const bosque = locations.find(l => l.name === 'Bosque')!;

    // Gather resources twice
    await repo.gatherResource(player.id, bosque);
    const updatedPlayer = await repo.gatherResource(player.id, bosque);

    const maderaRoble = updatedPlayer!.inventory.find(i => i.name === 'Madera de Roble');
    expect(maderaRoble!.quantity).toBe(2);
  });
});
