import { randomUUID } from "node:crypto";

const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100) || "item";

export const createBuybackItemHandle = (name: string) => `${slugify(name)}`;

export const createBuybackImageFilename = (name: string, extension: string) =>
  `buyback-${slugify(name)}-${new Date().toISOString().replace(/\D/g, "")}-${randomUUID()}.${extension}`;

export const getFileKeyFromUrls = (
  previousUrl: string,
  uploadedUrl: string,
  uploadedFileKey: string,
) => {
  try {
    const previous = new URL(previousUrl);
    const uploaded = new URL(uploadedUrl);
    const encodedUploadedKey = uploadedFileKey
      .split("/")
      .map(encodeURIComponent)
      .join("/");

    if (previous.origin !== uploaded.origin || !encodedUploadedKey) {
      return undefined;
    }

    const uploadedPathSuffix = `/${encodedUploadedKey}`;

    if (!uploaded.pathname.endsWith(uploadedPathSuffix)) {
      return undefined;
    }

    const basePath = uploaded.pathname.slice(0, -encodedUploadedKey.length);

    if (!previous.pathname.startsWith(basePath)) {
      return undefined;
    }

    const previousKey = previous.pathname.slice(basePath.length);
    return previousKey ? decodeURIComponent(previousKey) : undefined;
  } catch {
    return undefined;
  }
};
