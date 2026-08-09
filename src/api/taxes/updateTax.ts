'use server';
import { createFeathersServerClient } from '@/services/feathersServer';
import { apiServices } from '../services';
import { type Tax, type TaxUpdateData } from './types';
/**
 * Patches an existing tax in place. Used by the property form's edit-mode
 * flow when the user clicks the pencil on an attached tax row, edits it in
 * `TaxDrawer`, and saves — the server returns the updated tax so the
 * container can keep its `existingTaxes` list in sync.
 */
export const updateTax = async (id: string, data: TaxUpdateData): Promise<Tax> => {
    throw new Error("public-skeleton: not implemented");
};
