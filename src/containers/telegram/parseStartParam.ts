import { appRoutes } from '@/config/appRoutes';
export interface ParsedStartParam {
    pathname: string;
    query?: Record<string, string>;
}
export function parseStartParam(raw: string | null | undefined): ParsedStartParam {
    throw new Error("public-skeleton: not implemented");
}
