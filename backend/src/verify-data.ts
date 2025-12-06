import { AppDataSource } from "./data-source";
import { Flight } from "./entities/Flight";
import { Like } from "typeorm";

async function verify() {
    try {
        await AppDataSource.initialize();
        console.log("Data Source has been initialized!");

        const flightRepository = AppDataSource.getRepository(Flight);

        const lucknowCount = await flightRepository.count({
            where: [
                { from: "Lucknow" },
                { to: "Lucknow" }
            ]
        });
        console.log(`Flights involving Lucknow: ${lucknowCount}`);

        const delhiCount = await flightRepository.count({
            where: [
                { from: "Delhi" },
                { to: "Delhi" }
            ]
        });
        console.log(`Flights involving Delhi: ${delhiCount}`);

        const total = await flightRepository.count();
        console.log(`Total flights: ${total}`);

        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
}

verify();
