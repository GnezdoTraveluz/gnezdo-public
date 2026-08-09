'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { type FeathersResponse } from '@/types';
import { apiServices } from '../services';
import { type Booking, type FetchBookingsQuery } from './types';
export const fetchBookings = async ({ query }: FetchBookingsQuery): Promise<FeathersResponse<Booking>> => {
    throw new Error("public-skeleton: not implemented");
};
