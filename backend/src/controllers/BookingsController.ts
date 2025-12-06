import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Booking } from "../entities/Booking";

const bookingRepository = AppDataSource.getRepository(Booking);

export const createBooking = async (req: Request, res: Response): Promise<void> => {
    const { flightId, passengerName, passengerEmail, passportNumber, userId } = req.body;

    try {
        const booking = bookingRepository.create({
            flightId,
            passengerName,
            passengerEmail,
            passportNumber,
            userId,
        });

        await bookingRepository.save(booking);

        res.status(201).json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getBooking = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    try {
        const booking = await bookingRepository.findOneBy({ id });
        if (!booking) {
            res.status(404).json({ message: "Booking not found" });
            return;
        }

        res.json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getUserBookings = async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params;

    try {
        const bookings = await bookingRepository.find({
            where: { userId },
            order: { createdAt: "DESC" }
        });
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
