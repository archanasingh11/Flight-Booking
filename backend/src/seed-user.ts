import { AppDataSource } from "./data-source";
import { User } from "./entities/User";
import bcrypt from "bcryptjs";

async function seedUser() {
    try {
        await AppDataSource.initialize();
        console.log("Data Source has been initialized!");

        const userRepository = AppDataSource.getRepository(User);

        const email = "admin@example.com";
        const password = "password123";
        const name = "Admin User";

        // Check if user exists
        const existingUser = await userRepository.findOneBy({ email });
        if (existingUser) {
            console.log("Default user already exists.");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = userRepository.create({
            email,
            password: hashedPassword,
            name,
        });

        await userRepository.save(user);
        console.log(`Created default user: ${email} / ${password}`);
        process.exit(0);

    } catch (err) {
        console.error("Error creating user:", err);
        process.exit(1);
    }
}

seedUser();
