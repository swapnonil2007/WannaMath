import { buildSearchIndex } from "@/lib/seo/searchIndex";

export const dynamic = "force-static";

export function GET() {
  const items = buildSearchIndex();
  return Response.json(items, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
