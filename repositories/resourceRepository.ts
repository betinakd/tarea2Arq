import { Gather } from "../models/gather";
import { Resource } from "../models/resource";

export interface Location {
    name: string;
    type: string;
    resources: string[];
}

export interface ResourceRepository {
    getAllLocations(): Promise<Location[]>;
    gatherResource(playerId: string, item: Resource): Promise<Resource | null>;
}

export class InMemoryResourceRepository implements ResourceRepository {
    private static instance: InMemoryResourceRepository;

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

    private gathers: Gather[] = [];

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

    async gatherResource(playerId: string, item: Resource): Promise<Resource | null> {
        if (!playerId || !item) {
            return null;
        }
        const gather: Gather = { playerId, resource: item };
        this.gathers.push(gather);
        return item;
    }
}
