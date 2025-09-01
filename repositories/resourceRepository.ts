import { InventoryItem } from "../models/inventoryItem";
import { Location } from "../models/location";
import { Player } from "../models/player";
import { InMemoryPlayerRepository } from "./playerRepository";

export interface ResourceRepository {
    getAllLocations(): Promise<Location[]>;
    gatherResource(playerId: string, loc: Location): Promise<Player | null>;
}

export class InMemoryResourceRepository implements ResourceRepository {
    private static instance: InMemoryResourceRepository;
    private userRepository = InMemoryPlayerRepository.getInstance();
    private locations: Location[] = [
        {
            name: "Bosque",
            type: "Tala",
            resources: ["Madera de Roble", "Madera de Pino", "Arce Raro"],
        },
        {
            name: "Mina",
            type: "Minería",
            resources: ["Mineral de Hierro", "Mineral de Cobre", "Gemas Raras"],
        },
        {
            name: "Cantera",
            type: "Minería",
            resources: ["Piedra", "Mármol", "Cristal"],
        },
    ];


    private constructor() { }

    public static getInstance(): InMemoryResourceRepository {
        if (!InMemoryResourceRepository.instance) {
            InMemoryResourceRepository.instance = new InMemoryResourceRepository();
        }
        return InMemoryResourceRepository.instance;
    }

    async getAllLocations(): Promise<Location[]> {
        return this.locations;
    }

async gatherResource(playerId: string, loc: Location): Promise<Player | null> {
    if (!playerId || !loc) {
        return null;
    }

    const player = await this.userRepository.getPlayerById(playerId);
    if (!player) {
        return null;
    }

    // Buscar la ubicación real por nombre
    const location = this.locations.find(l => l.name === loc.name);
    if (!location) return null;

    for (const resource of location.resources) {
        let item = player.inventory.find(i => i.name === resource);

        if (item) {
            item.quantity += 1;
        } else {

            const newItem: InventoryItem = {
                id: crypto.randomUUID(),
                name: resource,
                quantity: 1
            };
            player.inventory.push(newItem);
        }
    }

    await this.userRepository.updatePlayer(playerId, player);

    return player;
}
}
