import { Request, Response } from 'express';
import { ResourceService } from '../services/resourceService';

const resourceService = new ResourceService();


export const listLocations = async (req: Request, res: Response) => {
	const locations = await resourceService.getLocations();
	res.status(200).json(locations);
};

export const gatherResource = async (req: Request, res: Response) => {
	const result = await resourceService.gatherResource(req.params.id, req.body);
	res.status(200).json({ message: "player gather correctly", result });
};
