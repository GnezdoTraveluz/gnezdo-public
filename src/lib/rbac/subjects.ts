import { isClient, isManager, isSuperadmin, type Role } from './roles';
export type Subject = 'properties' | 'bookings' | 'dashboard' | 'reports' | 'channex' | 'users' | 'channex-reconcile' | 'policies' | 'taxes';
export type Action = 'read' | 'write' | 'delete' | 'manage';
// Single source of truth for "can this role do X on Y".
// Mirrors the verification matrix in /Users/shakhboz/.claude/plans/create-a-plan-for-hashed-kurzweil.md
export function can(role: Role | null, action: Action, subject: Subject): boolean {
    throw new Error("public-skeleton: not implemented");
}
