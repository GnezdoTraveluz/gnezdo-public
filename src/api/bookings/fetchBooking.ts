'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Booking } from './types';
export const fetchBooking = async (id: string): Promise<Booking | null> => {
    throw new Error("public-skeleton: not implemented");
};
