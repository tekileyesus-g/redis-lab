import { Router } from "express";
import { z } from "zod";

import {
  setString,
  getString,
  incrementString,
  decrementString,
  getTTL,
  deleteString,
} from "../services/string.service.js";

const router = Router();

const keySchema = z.string().min(1).max(100);

const setSchema = z.object({
  value: z.string(),
  ttl: z.number().int().positive().optional(),
});

// SET
router.post("/:key", async (req, res) => {
  const keyResult = keySchema.safeParse(req.params.key);
  const bodyResult = setSchema.safeParse(req.body);

  if (!keyResult.success || !bodyResult.success) {
    return res.status(400).json({
      message: "Invalid key or request body",
    });
  }

  const { value, ttl } = bodyResult.data;

  await setString(keyResult.data, value, ttl);

  res.status(201).json({
    message: "Value stored successfully",
    key: keyResult.data,
    value,
  });
});

// GET
router.get("/:key", async (req, res) => {
  const keyResult = keySchema.safeParse(req.params.key);

  if (!keyResult.success) {
    return res.status(400).json({
      message: "Invalid key ",
    });
  }

  const key = keyResult.data;
  const value = await getString(key);

  if (value === null) {
    return res.status(404).json({
      message: "Key not found",
    });
  }

  const ttl = await getTTL(key);

  res.json({
    key,
    value,
    ttl,
  });
});

// INCR
router.post("/:key/increment", async (req, res) => {
  const result = keySchema.safeParse(req.params.key);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid key ",
    });
  }

  const value = await incrementString(result.data);

  res.json({
    message: "Value incremented",
    value,
  });
});

// DECR
router.post("/:key/decrement", async (req, res) => {
  const result = keySchema.safeParse(req.params.key);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid key ",
    });
  }

  const value = await decrementString(result.data);

  res.json({
    message: "Value incremented",
    value,
  });
});

// DELETE
router.delete("/:key", async (req, res) => {
  const result = keySchema.safeParse(req.params.key);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid key ",
    });
  }

  const deleted = await deleteString(result.data);

  res.json({
    message: "Successfully Deleted",
    deleted,
  });
});

export default router;
