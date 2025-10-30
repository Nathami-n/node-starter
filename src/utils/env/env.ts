import { z } from "zod";

import { cleanEnv } from "./clean-env";


const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.number().default(5000),
});

const serverEnvObject = envSchema.parse(cleanEnv(process.env));


export const {
  NODE_ENV,
  PORT
} = serverEnvObject;
