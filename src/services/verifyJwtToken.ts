'use server';
import { jwtDecode } from 'jwt-decode';
export const verifyJwtToken = async (jwt: string): Promise<boolean> => {
    throw new Error("public-skeleton: not implemented");
};
