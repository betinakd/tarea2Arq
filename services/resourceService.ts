import { Resource } from '../models/resource';
import { InMemoryResourceRepository } from '../repositories/resourceRepository';
import { ApiError } from '../utils/ApiError';
import { PlayerService } from './playerService';

export class ResourceService {
    private resourceRepo = InMemoryResourceRepository.getInstance();
    private playerService = new PlayerService();

    async getLocations() {
        return this.resourceRepo.getAllLocations();
    }

    async gatherResource(playerId: string, resource: Resource) {
        const player = await this.playerService.getPlayer(playerId);
        if (!player) {
            throw new ApiError(404, 'Player not found');
        }
        return player;
    }
}
