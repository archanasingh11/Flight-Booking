"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBooking = exports.createBooking = void 0;
const data_source_1 = require("../data-source");
const Booking_1 = require("../entities/Booking");
const bookingRepository = data_source_1.AppDataSource.getRepository(Booking_1.Booking);
const createBooking = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { flightId, passengerName, passengerEmail, passportNumber, userId } = req.body;
    try {
        const booking = bookingRepository.create({
            flightId,
            passengerName,
            passengerEmail,
            passportNumber,
            userId,
        });
        yield bookingRepository.save(booking);
        res.status(201).json(booking);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});
exports.createBooking = createBooking;
const getBooking = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const booking = yield bookingRepository.findOneBy({ id });
        if (!booking) {
            res.status(404).json({ message: "Booking not found" });
            return;
        }
        res.json(booking);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});
exports.getBooking = getBooking;
