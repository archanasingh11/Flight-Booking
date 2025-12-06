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
exports.seedFlights = exports.searchFlights = void 0;
const data_source_1 = require("../data-source");
const Flight_1 = require("../entities/Flight");
const typeorm_1 = require("typeorm");
const flightRepository = data_source_1.AppDataSource.getRepository(Flight_1.Flight);
const searchFlights = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { from, to, date } = req.body;
    try {
        const flights = yield flightRepository.find({
            where: {
                from: (0, typeorm_1.Like)(`%${from}%`),
                to: (0, typeorm_1.Like)(`%${to}%`),
                date: date,
            },
        });
        res.json(flights);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});
exports.searchFlights = searchFlights;
const seedFlights = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const count = yield flightRepository.count();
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
        yield flightRepository.save(flights);
        res.json({ message: "Flights seeded successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
});
exports.seedFlights = seedFlights;
