import type { useTranslations } from 'next-intl';
type Translator = ReturnType<typeof useTranslations>;
/** Known property types get a translated label; anything else falls back to the raw string.
 *  Shared by `CalendarRow` and `BookingsFiltersMenu` so a new property type is a single edit. */
export const PROPERTY_TYPE_LABEL_KEYS: Record<string, string> = {
    apartment: 'property_type_apartment',
    hotel: 'property_type_hotel',
    hostel: 'property_type_hostel',
    camping: 'property_type_camping'
};
/** Returns the translated label for a property type, or the raw value when unknown. */
export const propertyTypeLabel = (type: string | undefined, t: Translator): string => {
    throw new Error("public-skeleton: not implemented");
};
