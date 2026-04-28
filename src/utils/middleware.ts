import type { Request, Response, NextFunction } from "express";

export const unknownEndpoint = (
  _request: Request,
  response: Response,
  _next: NextFunction
): void => {
  response.status(404).send({ error: "unknown endpoint" });
};
