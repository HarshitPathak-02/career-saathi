import test from "node:test";
import assert from "node:assert/strict";
import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import { errorMiddleware } from "../src/core/middleware/error.middleware.js";
import { AppError } from "../src/core/errors/app-error.js";
import { HTTP_STATUS } from "../src/core/constants/http-status.constants.js";

function createMockRes() {
  let statusCode = 200;
  let body: unknown = null;

  const res = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(payload: unknown) {
      body = payload;
      return this;
    },
  } as unknown as Response;

  return {
    res,
    getStatus: () => statusCode,
    getBody: () => body as { success: boolean; message: string },
  };
}

const mockReq = {
  method: "GET",
  originalUrl: "/api/v1/test",
} as Request;

const mockNext = (() => {}) as NextFunction;

test("errorMiddleware returns AppError statusCode and message", () => {
  const { res, getStatus, getBody } = createMockRes();
  errorMiddleware(new AppError(HTTP_STATUS.CONFLICT, "Already exists"), mockReq, res, mockNext);

  assert.equal(getStatus(), HTTP_STATUS.CONFLICT);
  assert.deepEqual(getBody(), { success: false, message: "Already exists" });
});

test("errorMiddleware maps Mongoose CastError to 400 Bad Request", () => {
  const { res, getStatus, getBody } = createMockRes();
  const castErr = new Error("Cast to ObjectId failed");
  castErr.name = "CastError";

  errorMiddleware(castErr, mockReq, res, mockNext);

  assert.equal(getStatus(), HTTP_STATUS.BAD_REQUEST);
  assert.equal(getBody().success, false);
});

test("errorMiddleware maps Mongo duplicate key E11000 to 409 Conflict", () => {
  const { res, getStatus, getBody } = createMockRes();
  const dupErr = Object.assign(new Error("E11000 duplicate key"), { code: 11000 });

  errorMiddleware(dupErr, mockReq, res, mockNext);

  assert.equal(getStatus(), HTTP_STATUS.CONFLICT);
  assert.equal(getBody().success, false);
});

test("errorMiddleware maps Multer LIMIT_FILE_SIZE to 413 Payload Too Large", () => {
  const { res, getStatus, getBody } = createMockRes();
  const multerErr = new multer.MulterError("LIMIT_FILE_SIZE");

  errorMiddleware(multerErr, mockReq, res, mockNext);

  assert.equal(getStatus(), HTTP_STATUS.PAYLOAD_TOO_LARGE);
  assert.equal(getBody().success, false);
});

test("errorMiddleware falls back to 500 Internal Server Error for unknown errors", () => {
  const { res, getStatus, getBody } = createMockRes();

  errorMiddleware(new Error("Unexpected crash"), mockReq, res, mockNext);

  assert.equal(getStatus(), HTTP_STATUS.INTERNAL_SERVER_ERROR);
  assert.deepEqual(getBody(), { success: false, message: "Internal Server Error" });
});
