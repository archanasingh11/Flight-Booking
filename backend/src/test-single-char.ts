import { AppDataSource } from "./data-source";
import { Flight } from "./entities/Flight";

async function testSingleChar() {
    try {
        await AppDataSource.initialize();
        const flightRepository = AppDataSource.getRepository(Flight);
        
        const query = "B";
        const locations = await flightRepository
            .createQueryBuilder("flight")
            .select("DISTINCT flight.from", "location")
            .where("flight.from ILIKE :query", { query: `%${query}%` })
            .limit(20)
            .getRawMany();

        console.log(`Query '${query}' returned:`, locations.map(l => l.location));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

testSingleChar();
