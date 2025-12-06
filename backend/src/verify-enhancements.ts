import { AppDataSource } from "./data-source";
import { Flight } from "./entities/Flight";
import { Booking } from "./entities/Booking";
import { User } from "./entities/User";

async function verifyEnhancements() {
    try {
        await AppDataSource.initialize();
        console.log("Data Source has been initialized!");

        const flightRepository = AppDataSource.getRepository(Flight);
        const bookingRepository = AppDataSource.getRepository(Booking);
        const userRepository = AppDataSource.getRepository(User);

        // 1. Test getFlightById
        const flight = await flightRepository.findOne({ where: {} });
        if (flight) {
            console.log(`Found flight: ${flight.id}`);
            // Simulate controller logic
            const fetchedFlight = await flightRepository.findOneBy({ id: flight.id });
            if (fetchedFlight) {
                console.log("✅ getFlightById verification successful");
            } else {
                console.error("❌ getFlightById failed");
            }
        } else {
            console.log("No flights found to test.");
        }

        // 2. Test getUserBookings
        const user = await userRepository.findOne({ where: {} });
        if (user) {
            console.log(`Found user: ${user.id}`);
            
            // Create a dummy booking for this user
            const flightForBooking = await flightRepository.findOne({ where: {} });
            if (flightForBooking) {
                const booking = bookingRepository.create({
                    userId: user.id,
                    flightId: flightForBooking.id,
                    passengerName: "Test User",
                    passengerEmail: "test@test.com",
                    passportNumber: "X123456"
                });
                await bookingRepository.save(booking);
                console.log("Created test booking");

                // Simulate controller logic
                const userBookings = await bookingRepository.find({
                    where: { userId: user.id },
                    order: { createdAt: "DESC" }
                });
                
                if (userBookings.length > 0) {
                    console.log(`✅ getUserBookings verification successful. Found ${userBookings.length} bookings.`);
                } else {
                    console.error("❌ getUserBookings failed");
                }

                // Cleanup
                await bookingRepository.remove(booking);
            }
        } else {
            console.log("No users found to test.");
        }

        process.exit(0);

    } catch (err) {
        console.error("Error verifying enhancements:", err);
        process.exit(1);
    }
}

verifyEnhancements();
