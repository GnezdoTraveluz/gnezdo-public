'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Booking } from './types';
export const deleteBooking = async (id: string): Promise<Booking> => {
    throw new Error("public-skeleton: not implemented");
};
