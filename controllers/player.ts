import { Request, Response } from 'express';
import { PlayerService } from '../services/playerService';
import { Player } from '../models/player';

const playerService = new PlayerService();

export const createPlayer = async (req: Request, res: Response) => {
    const playerData: Player = req.body;
    const player = await playerService.createPlayer(playerData);
    res.status(201).json(player);
};

export const getPlayer = async (req: Request, res: Response) => {
    const id = req.params.id;
    const player = await playerService.getPlayer(id);
    res.status(200).json(player);
};

export const updatePlayer = async (req: Request, res: Response) => {
    const id = req.params.id;
    const playerData: Player = req.body;
    const updated = await playerService.updatePlayer(id, playerData);
    res.status(200).json(updated);
};

export const deletePlayer = async (req: Request, res: Response) => {
    const id = req.params.id;
    const deleted = await playerService.deletePlayer(id);
    res.status(204).send();
};

export const getInventory = async (req: Request, res: Response) => {
    const player = await playerService.getPlayer(req.params.id);
    res.json(player.inventory);
};

export const deleteInventoryItem = async (req: Request, res: Response) => {
    const player = await playerService.getPlayer(req.params.id);
    const itemId = req.params.itemId;
    player.inventory = player.inventory.filter(item => item.id !== itemId);
    await playerService.updatePlayer(player.id, player);
    res.status(204).send();
};
