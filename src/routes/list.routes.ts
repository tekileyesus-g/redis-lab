import { Router } from "express";
import { z } from "zod";

import {
  pushToList,
  pushToListLeft,
  getList,
  popFromList,
  popFromListRight,
  getListLength,
} from "../services/list.service.js";

const router = Router();
const keySchema = z.string().min(1).max(100);
const valueSchema = z.string().min(1).max(100);

router.post("/:key", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);
  const value = valueSchema.safeParse(req.body.value);
  if (!key.success || !value.success) {
    return res.status(400).json({ error: "Invalid input" });
  }

  await pushToList(key.data, value.data);
  res.status(200).json({ message: "Value pushed to list successfully" });
});

router.post("/:key/left", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);
  const value = valueSchema.safeParse(req.body.value);
  if (!key.success || !value.success) {
    return res.status(400).json({ error: "Invalid input" });
  }

  await pushToListLeft(key.data, value.data);
  res.status(200).json({ message: "Value pushed to list (left) successfully" });
});

router.get("/:key", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);

  if (!key.success) {
    return res.status(400).json({ error: "Invalid key" });
  }
  const list = await getList(key.data);
  res.status(200).json({ message: "List retrieved successfully", list });
});

router.delete("/:key", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);

  if (!key.success) {
    return res.status(400).json({ error: "Invalid key" });
  }

  const value = await popFromList(key.data);
  res
    .status(200)
    .json({ message: "Value popped from list successfully", value });
});

router.delete("/:key/right", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);

  if (!key.success) {
    return res.status(400).json({ error: "Invalid key" });
  }
  const value = await popFromListRight(key.data);
  res
    .status(200)
    .json({ message: "Value popped from list (right) successfully", value });
});

router.get("/:key/length", async (req, res) => {
  const key = keySchema.safeParse(req.params.key);

  if (!key.success) {
    return res.status(400).json({ error: "Invalid key" });
  }
  const length = await getListLength(key.data);
  res
    .status(200)
    .json({ message: "List length retrieved successfully", length });
});

export default router;
