import { NextResponse } from 'next/server';
import { feathersServer } from '@/services/feathersServer';
import { getCurrentUser } from '@/services/getCurrentUser';
export async function POST(req: Request): Promise<NextResponse> {
    throw new Error("public-skeleton: not implemented");
}
