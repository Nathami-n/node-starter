import express, { type Express } from "express";


export const createServer = (): Express => {
  const app = express();

  app
    .disable("x-powered-by")
    .use(morgan("dev"))
    .use


  return app;;
}
