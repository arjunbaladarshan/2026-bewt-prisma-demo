import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaMariaDb({
  host: "localhost",
  user: "root",
  password: "",
  port: 3306,
  database: "nest_db_test",
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

export { prisma };
