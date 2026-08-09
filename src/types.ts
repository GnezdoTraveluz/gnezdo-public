export interface FeathersResponse<T> {
    data?: T[];
    total?: number;
    limit?: number;
    skip?: number;
    orderCounts?: { economy: number; comfort: number; business: number };
    availableVehicleTypes?: string[];
    /** Optional aggregate payload — services may attach a `stats` object for
     *  filter-badge counts. Kept loose (`unknown`) to avoid coupling every
     *  caller to every service's stats shape; services that use it narrow
     *  the type at the call site. */
    stats?: unknown;
}

export enum Currency {
    USD = 'USD',
    UZS = 'UZS',
    RUB = 'RUB',
    EUR = 'EUR',
    GBP = 'GBP'
}
export type CurrencyType = Currency.USD | Currency.UZS | Currency.RUB | Currency.EUR | Currency.GBP;

export interface SelectOption {
    value: string;
    labelKey: string;
    disabled?: boolean;
}

export interface RegionOption extends SelectOption {
    cities: SelectOption[];
}
