import { InMemoryPlayerRepository } from './playerRepository';

describe('InMemoryPlayerRepository', () => {
  let repo: InMemoryPlayerRepository;

  beforeEach(() => {
    repo = InMemoryPlayerRepository.getInstance();
    // Limpiar datos para tests independientes
    (repo as any).players = [];
  });

  it('should return the same instance (singleton)', () => {
    const repo1 = InMemoryPlayerRepository.getInstance();
    const repo2 = InMemoryPlayerRepository.getInstance();
    expect(repo1).toBe(repo2);
  });

  it('should create a player', async () => {
    const player = await repo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    expect(player.name).toBe('Test Player');
    expect(player.id).toBeDefined();
    expect(player.createdAt).toBeDefined();
  });

  it('should get player by id', async () => {
    const created = await repo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const found = await repo.getPlayerById(created.id);
    expect(found).toEqual(created);
  });

  it('should return null for non-existent player', async () => {
    const found = await repo.getPlayerById('non-existent-id');
    expect(found).toBeNull();
  });

  it('should update a player', async () => {
    const created = await repo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const updated = await repo.updatePlayer(created.id, {
      ...created,
      level: 2
    });

    expect(updated?.level).toBe(2);
    expect(updated?.id).toBe(created.id); // ID should remain the same
  });

  it('should return null when updating non-existent player', async () => {
    const result = await repo.updatePlayer('non-existent-id', {} as any);
    expect(result).toBeNull();
  });

  it('should delete a player', async () => {
    const created = await repo.createPlayer({
      name: 'Test Player',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const deleted = await repo.deletePlayer(created.id);
    expect(deleted).toBe(true);

    const found = await repo.getPlayerById(created.id);
    expect(found).toBeNull();
  });

  it('should return false when deleting non-existent player', async () => {
    const result = await repo.deletePlayer('non-existent-id');
    expect(result).toBe(false);
  });

  it('should get all players', async () => {
    const player1 = await repo.createPlayer({
      name: 'Player 1',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const player2 = await repo.createPlayer({
      name: 'Player 2',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: [],
      learnableRecipes: []
    });

    const allPlayers = await repo.getAllPlayers();
    expect(allPlayers).toHaveLength(2);
    expect(allPlayers).toContain(player1);
    expect(allPlayers).toContain(player2);
  });
});
