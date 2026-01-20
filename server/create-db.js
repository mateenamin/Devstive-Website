
import pkg from 'pg';
const { Client } = pkg;
import dotenv from 'dotenv';
dotenv.config();

const createDb = async () => {
    const client = new Client({
        user: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 5432,
        database: 'defaultdb', // Connect to defaultdb to create the new one
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();
        console.log('Connected to defaultdb.');

        // Check if database exists first
        const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'bth-db'");
        if (res.rowCount === 0) {
            await client.query('CREATE DATABASE "bth-db"');
            console.log('Database "bth-db" created successfully.');
        } else {
            console.log('Database "bth-db" already exists.');
        }
    } catch (err) {
        console.error('Error creating database:', err);
    } finally {
        await client.end();
    }
};

createDb();
