import { Location } from '../models/location';
import { Player } from '../models/player';
import { InMemoryPlayerRepository } from '../repositories/playerRepository';
import { InMemoryResourceRepository } from '../repositories/resourceRepository';
import { ApiError } from '../utils/ApiError';
import { PlayerService } from './playerService';

export class ResourceService {
    private resourceRepo = InMemoryResourceRepository.getInstance();
    private playerService = new PlayerService();

    async getLocations() {
        return this.resourceRepo.getAllLocations();
    }

    async gatherResource(playerId: string, resource: Location): Promise<Player | null> {
        if (!resource) {
            throw new ApiError(404, 'Resource not found');
        }
        const player = await this.playerService.getPlayer(playerId);
        if (!player) {
            throw new ApiError(404, `Player not found: ${playerId}`);
        }
        const result = await this.resourceRepo.gatherResource(playerId, resource);

        return result;
    }
}
