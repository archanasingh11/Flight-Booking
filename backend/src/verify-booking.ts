import { AppDataSource } from "./data-source";
import { Booking } from "./entities/Booking";

async function verifyBookings() {
    try {
        await AppDataSource.initialize();
        console.log("Data Source has been initialized!");

        const bookingRepository = AppDataSource.getRepository(Booking);

        // Create a test booking
        const testBooking = bookingRepository.create({
            flightId: "test-flight-id",
            passengerName: "Test Passenger",
            passengerEmail: "test@example.com",
            passportNumber: "A1234567",
            userId: "test-user-id"
        });

        await bookingRepository.save(testBooking);
        console.log("Created test booking.");

        // Verify it exists
        const count = await bookingRepository.count();
        console.log(`Total bookings in DB: ${count}`);

        const savedBooking = await bookingRepository.findOneBy({ passengerEmail: "test@example.com" });
        if (savedBooking) {
            console.log("Verified booking persistence:", savedBooking);
        } else {
            console.error("Failed to find saved booking!");
        }

        // Clean up
        await bookingRepository.remove(testBooking);
        console.log("Cleaned up test booking.");

        process.exit(0);

    } catch (err) {
        console.error("Error verifying bookings:", err);
        process.exit(1);
    }
}

verifyBookings();
