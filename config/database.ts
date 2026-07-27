import mysql from 'mysql2/promise';
import { PrismaClient } from "../generated/prisma/client.js";
import dotenv from 'dotenv';

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

if(!databaseUrl) {
    throw new Error("DATABASE_URL no está definida en el .env");
}

export const pool = mysql.createPool({
    uri: databaseUrl,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export async function connectDatabase(): Promise<void>{
    try{
    const connection = await pool.getConnection();
    console.log("connection succesful");
    } catch (e) {
        if (e instanceof Error)
            console.error(e.message);
        throw e;
    }
}
