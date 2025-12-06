import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Flight } from "../entities/Flight";
import { Like, ILike } from "typeorm";

const flightRepository = AppDataSource.getRepository(Flight);

export const searchFlights = async (req: Request, res: Response): Promise<void> => {
    const { from, to, date } = req.body;

    try {
        const flights = await flightRepository.find({
            where: {
                from: ILike(`%${from}%`),
                to: ILike(`%${to}%`),
                date: date,
            },
        });

        res.json(flights);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const seedFlights = async (req: Request, res: Response): Promise<void> => {
    try {
        const count = await flightRepository.count();
        if (count > 0) {
            res.json({ message: "Flights already seeded" });
            return;
        }

        const flights = [
            {
                airline: "Delta",
                flightNumber: "DL123",
                departureTime: "10:00 AM",
                arrivalTime: "02:00 PM",
                duration: "4h 00m",
                price: 250,
                from: "New York",
                to: "London",
                date: "2023-12-25",
            },
            {
                airline: "British Airways",
                flightNumber: "BA456",
                departureTime: "06:00 PM",
                arrivalTime: "06:00 AM",
                duration: "7h 00m",
                price: 400,
                from: "New York",
                to: "London",
                date: "2023-12-25",
            },
             {
                airline: "Emirates",
                flightNumber: "EK789",
                departureTime: "11:00 AM",
                arrivalTime: "08:00 PM",
                duration: "14h 00m",
                price: 800,
                from: "Dubai",
                to: "New York",
                date: "2023-12-26",
            },
        ];

        await flightRepository.save(flights);
        res.json({ message: "Flights seeded successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getLocations = async (req: Request, res: Response): Promise<void> => {
    const { query } = req.query;

    if (!query) {
        res.json([]);
        return;
    }

    const queryStr = (query as string).trim();

    try {
        const locations = await flightRepository
            .createQueryBuilder("flight")
            .select("DISTINCT flight.from", "location")
            .where("flight.from ILIKE :query", { query: `%${queryStr}%` })
            .limit(20)
            .getRawMany();

        const uniqueLocations = Array.from(new Set(locations.map(l => l.location)));
        res.json(uniqueLocations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getFlightById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    try {
        const flight = await flightRepository.findOneBy({ id });
        if (!flight) {
            res.status(404).json({ message: "Flight not found" });
            return;
        }
        res.json(flight);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
