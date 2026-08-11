import { getAuth } from "@/lib/auth/server";

type RouteContext = { params: Promise<{ path: string[] }> };

export function GET(request: Request, ctx: RouteContext) {
  return getAuth().handler().GET(request, ctx);
}

export function POST(request: Request, ctx: RouteContext) {
  return getAuth().handler().POST(request, ctx);
}
