import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { verifyBrowserAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const GUIDE_NAME = /^Form[1-5]-Bab[1-9]-Teachers-Guide\.pdf$/;

/**
 * Teacher's Guides hold every answer key, so they live outside `public/` and
 * are served only to a real, unexpired admin session. Middleware checks just
 * that a cookie exists, which anyone can fake.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  if (!(await verifyBrowserAdminSession()))
    return new Response("Teacher sign-in required.", { status: 403, headers: { "Cache-Control": "no-store" } });
  const { file } = await params;
  if (!GUIDE_NAME.test(file)) return new Response("Not found.", { status: 404 });
  const location = path.join(process.cwd(), "teacher-guides", file);
  const info = await stat(location).catch(() => null);
  if (!info?.isFile()) return new Response("Not found.", { status: 404 });
  // Streamed: the larger guides are over the host's limit for a buffered response.
  return new Response(Readable.toWeb(createReadStream(location)) as ReadableStream, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(info.size),
      "Content-Disposition": `inline; filename="${file}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
