import { promises as fs } from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "public", "content", "config");

async function readContentFile<T>(filename: string): Promise<T> {
  const filePath = path.join(CONTENT_DIR, filename);
  const data = await fs.readFile(filePath, "utf8");
  return JSON.parse(data) as T;
}

export async function getSiteConfig() {
  return readContentFile("site.json");
}

export async function getHomeContent() {
  return readContentFile("home.json");
}

export async function getContactContent() {
  return readContentFile("contact.json");
}

export async function getTreksContent() {
  return readContentFile("treks.json");
}

export async function getToursContent() {
  return readContentFile("tours.json");
}

export async function getGalleryContent() {
  return readContentFile("gallery.json");
}

