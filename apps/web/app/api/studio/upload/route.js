import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

/**
 * POST /api/studio/upload
 * Generates a short-lived Cloudinary signed upload payload for Studio media uploads.
 */
export async function POST(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      {
        error: "Cloudinary env vars (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured yet on Vercel.",
        configured: false,
      },
      { status: 503 },
    );
  }

  let folder = "vira/portfolio";
  try {
    const body = await request.json();
    if (body?.folder && typeof body.folder === "string") {
      folder = body.folder.replace(/[^a-zA-Z0-9/_-]/g, "");
    }
  } catch {
    // Optional JSON body
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(toSign).digest("hex");

  return NextResponse.json({
    configured: true,
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
  });
}
