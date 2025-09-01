import { ResourceService } from './resourceService';
import { PlayerService } from './playerService';

describe('ResourceService', () => {
    let resourceService: ResourceService;
    let playerService: PlayerService;
    let playerId: string;

    beforeEach(async () => {
        resourceService = new ResourceService();
        playerService = new PlayerService();
        const player = await playerService.createPlayer({
            name: 'Ash',
            level: 1,
            experience: 0,
            skills: { mining: 1, woodcutting: 1, crafting: 1 },
            inventory: []
        } as any);
        playerId = player.id;
    });

    it('should gather a resource and add it to inventory', async () => {
        const resource = { name: 'Madera de Roble', type: 'Tala', resources: [] };
        const player = await resourceService.gatherResource(playerId, resource) as any; // o as Player si tienes el tipo importado
        expect(player).toBeTruthy();
        expect(player.inventory.find((i: any) => i.name === 'Madera de Roble')).toBeDefined();
    });
});
