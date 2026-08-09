import type { CountryCode } from 'libphonenumber-js';

export type PhoneValue = {
    countryIso: CountryCode;
    nationalDigits: string; // bare subscriber digits, no +, no spaces, no national prefix
};

export type PhoneInputProps = {
    value: PhoneValue | null;
    onChange: (v: PhoneValue | null) => void;
    defaultCountry?: CountryCode;
    requiredField?: boolean;
    error?: string;
    disabled?: boolean;
    id?: string;
    name?: string;
    autoFocus?: boolean;
    autoComplete?: string;
    'aria-describedby'?: string;
    className?: string;
};
