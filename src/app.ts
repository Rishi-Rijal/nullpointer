import express, { type Request, type Response } from 'express';
import cors from 'cors';
import { pinoHttp } from 'pino-http'
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const app = express();

app.use(cors({
  origin: "http://localhost:8000",
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  methods: ["GET", "PUT", "POST", "PATCH", "DELETE"]
}));


app.use(pinoHttp({

  redact: {
    paths: [
      "req.headers.cookie",
      "req.headers.authorization",
      "req.body.password",
      "req.body.confirmPassword",
      "req.body.creditCard",
      "res.headers['set-cookie']"
    ],
    censor: "[REDACTED]",
  },

  serializers: {
    req: (req) => ({
      id: req.id,
      method: req.method,
      url: req.url,
    }),
    res: (res) => ({
      statusCode: res.statusCode
    })
  }
}));

(async function connectDB() {

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const db = drizzle({ client: pool });
})();




export default app;