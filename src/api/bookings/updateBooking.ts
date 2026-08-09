'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Booking } from './types';
export const updateBooking = async (id: string, data: Partial<Booking>): Promise<Booking> => {
    throw new Error("public-skeleton: not implemented");
};
