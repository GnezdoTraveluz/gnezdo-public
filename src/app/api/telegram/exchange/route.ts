import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
const REST_FALLBACK = 'http://localhost:3030/api/v1';
export async function POST(req: Request): Promise<NextResponse> {
    throw new Error("public-skeleton: not implemented");
}
