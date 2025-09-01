import { PlayerService } from './playerService';

describe('PlayerService', () => {
  let service: PlayerService;

  beforeEach(() => {
    service = new PlayerService();
  });

  it('should create a player', async () => {
    const player = await service.createPlayer({
      name: 'Ash',
      level: 1,
      experience: 0,
      skills: { mining: 1, woodcutting: 1, crafting: 1 },
      inventory: []
    } as any);
    expect(player.name).toBe('Ash');
    expect(player.level).toBe(1);
    expect(player.id).toBeDefined();
  });
});
