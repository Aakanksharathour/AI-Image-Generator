import OpenAI from "openai";
import { Image } from "../models/Image.js";
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
/**
 * POST /api/generate-image — generates an image and persists prompt + URL.
 */
export async function generateImage(req, res) {
  try {
    const { prompt } = req.body;
    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required and must be a non-empty string",
      });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Server misconfiguration: OPENAI_API_KEY is missing",
      });
    }
    const trimmedPrompt = prompt.trim();
    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt: trimmedPrompt,
      n: 1,
      size: "1024x1024",
    });
    const first = response.data?.[0];
    let imageUrl = first?.url;
    // Some responses may return base64 instead of URL
    if (!imageUrl && first?.b64_json) {
      imageUrl = `data:image/png;base64,${first.b64_json}`;
    }
    if (!imageUrl) {
      return res.status(502).json({
        success: false,
        message: "OpenAI did not return an image URL or base64 data",
      });
    }
    const doc = await Image.create({
      userId: req.user.id,
      prompt: trimmedPrompt,
      imageUrl,
    });
    return res.status(201).json({
      success: true,
      data: {
        id: doc._id,
        prompt: doc.prompt,
        imageUrl: doc.imageUrl,
        createdAt: doc.createdAt,
      },
    });
  } catch (err) {
    console.error("generateImage error:", err);
    const message =
      err?.response?.data?.error?.message ||
      err?.message ||
      "Failed to generate image";
    const status = err?.status || 500;
    return res.status(status >= 400 && status < 600 ? status : 500).json({
      success: false,
      message,
    });
  }
}
/**
 * GET /api/images — list all saved images, newest first.
 */
export async function listImages(req, res) {
  try {
    const images = await Image.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({
      success: true,
      data: images.map((img) => ({
        id: img._id,
        prompt: img.prompt,
        imageUrl: img.imageUrl,
        createdAt: img.createdAt,
      })),
    });
  } catch (err) {
    console.error("listImages error:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch images",
    });
  }
}