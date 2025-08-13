import "dotenv/config";
import { Client } from "pg";

const DB_NAME = process.env.DATABASE;
const DB_USER = process.env.USER;
const DB_PASSWORD = process.env.PASSWORD;
const DB_HOST = process.env.HOST;
const DB_PORT = process.env.PG_PORT;

const createTablesIfNotExists = async () => {
    const client = new Client({
        user: DB_USER,
        host: DB_HOST,
        database: DB_NAME,
        password: DB_PASSWORD,
        port: DB_PORT,
    });

    try {
        await client.connect();
        console.log("Connected to the database");

        const createUsersTableQuery = `
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                username VARCHAR(50) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                email VARCHAR(100) NOT NULL UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

        const createQuestionsTableQuery = `
            CREATE TABLE IF NOT EXISTS questions (
                id SERIAL PRIMARY KEY,
                question_text TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

        await client.query(createUsersTableQuery);
        await client.query(createQuestionsTableQuery);
        console.log("Tables created or already exist");
    } catch (error) {
        console.error("Error creating tables:", error);
    } finally {
        await client.end();
        console.log("Database connection closed");
    }
};

(async () => {
    await createTablesIfNotExists();
})();
