import { Router } from "express";
import { z } from "zod";

import {
  setHashFields,
  getHashField,
  getAllHashFields,
  deleteHashField,
  countHashField,
  incrementHashField,
  existHashField,
} from "../services/hash.service.js";

const router = Router();

const keySchema = z.string().min(1).max(100);

const hashSchema = z.record(z.string(), z.string());

// Create or upadate hash
router.post("/:key", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);
  const body = hashSchema.safeParse(req.body);

  if (!key.success || !body.success) {
    return res.status(400).json({
      message: "Invalid key or request body",
    });
  }

  const result = await setHashFields(key.data, body.data);
  res.status(200).json({
    message: "Hash fields set successfully",
    fieldsAddedorUpdated: result,
  });
});

// Get entire hash
router.get("/:key", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);

  if (!key.success) {
    return res.status(400).json({
      message: "Invalid key",
    });
  }

  const result = await getAllHashFields(key.data);
  res.status(200).json({
    message: "Hash fields retrieved successfully",
    fields: result,
  });
});

// Get individual field
router.get("/:key/field/:field", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);
  const field = keySchema.safeParse(req.params.field);

  if (!key.success || !field.success) {
    return res.status(400).json({
      message: "Invalid key or field",
    });
  }

  const value = await getHashField(key.data, field.data);

  if (value === null) {
    return res.status(404).json({
      message: "Field not found",
    });
  }

  res.json({
    field: req.params.field,
    value,
  });
});

// Check if field exists
router.get("/:key/field/:field/exist", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);

  if (!key.success) {
    return res.status(400).json({
      message: "Invalid key",
    });
  }

  const exists = await existHashField(key.data, req.params.field);

  res.json({
    exists: Boolean(exists),
  });
});

// Increment numeric field
router.post("/:key/increment/:field", async (req, res) => {
  const body = z.object({
    amount: z.number().int(),
  }).safeParse(req.body);

  if (!body.success) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const value = await incrementHashField(
    req.params.key,
    req.params.field,
    body.data.amount
  );

  res.json({ field: req.params.field, value });
});

// Count fields
router.get("/:key/count", async (req, res) => {
  const count = await countHashField(req.params.key);
  res.json({ count });
});

// Delete field
router.delete("/:key/field/:field", async (req, res) => {
  const deleted = await deleteHashField(
    req.params.key,
    req.params.field
  );

  res.json({ deleted: deleted === 1 });
});

export default router;
