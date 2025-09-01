import { Player } from '../models/player';
import { PlayerRepository, InMemoryPlayerRepository } from '../repositories/playerRepository';
import { ApiError } from '../utils/ApiError';

export class PlayerService {
    private playerRepository: PlayerRepository;

    constructor(playerRepository: PlayerRepository = InMemoryPlayerRepository.getInstance()) {
        this.playerRepository = playerRepository;
    }

    async getPlayer(id: string): Promise<Player> {
        const player = await this.playerRepository.getPlayerById(id);
        if (!player) {
            throw new ApiError(404, 'Player not found');
        }
        return player;
    }

    async createPlayer(player: Player): Promise<Player> {
        if (!player.name) {
            throw new ApiError(400, 'Player name is required');
        }
        return this.playerRepository.createPlayer(player);
    }

    async updatePlayer(id: string, player: Player): Promise<Player> {
        const updated = await this.playerRepository.updatePlayer(id, player);
        if (!updated) {
            throw new ApiError(404, 'Player not found');
        }
        return updated;
    }

    async deletePlayer(id: string): Promise<boolean> {
        if (!id) {
            throw new ApiError(400, 'Player ID is required');
        }
        return this.playerRepository.deletePlayer(id);
    }
}
