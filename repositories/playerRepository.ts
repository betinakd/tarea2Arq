import { Player } from "../models/player";

export interface PlayerRepository {
  getAllPlayers(): Promise<Player[]>;
  getPlayerById(id: string): Promise<Player | null>;
  createPlayer(player: Player): Promise<Player>;
  updatePlayer(id: string, player: Player): Promise<Player | null>;
  deletePlayer(id: string): Promise<boolean>;
}

export class InMemoryPlayerRepository implements PlayerRepository {
  private static instance: InMemoryPlayerRepository;
  private players: Player[] = [];

  private constructor() {}

  public static getInstance(): InMemoryPlayerRepository {
    if (!InMemoryPlayerRepository.instance) {
      InMemoryPlayerRepository.instance = new InMemoryPlayerRepository();
    }
    return InMemoryPlayerRepository.instance;
  }

  async getAllPlayers(): Promise<Player[]> {
    return this.players;
  }

  async getPlayerById(id: string): Promise<Player | null> {
    return this.players.find(player => player.id === id) || null;
  }

  async createPlayer(playerData: Omit<Player, 'id' | 'createdAt'>): Promise<Player> {
    const player: Player = {
      ...playerData,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };
    this.players.push(player);
    return player;
  }

  async updatePlayer(id: string, player: Player): Promise<Player | null> {
    const index = this.players.findIndex(p => p.id === id);
    if (index === -1) return null;
    const original = this.players[index];
    const updated: Player = {
      ...player,
      id: original.id,
      createdAt: original.createdAt
    };
    this.players[index] = updated;
    return updated;
  }

  async deletePlayer(id: string): Promise<boolean> {
    const index = this.players.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.players.splice(index, 1);
    return true;
  }
}


