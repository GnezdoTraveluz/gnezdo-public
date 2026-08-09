import { type SelectOption } from '@/types';

export const COUNTRIES: readonly SelectOption[] = [
    { value: 'UZ', labelKey: 'country_UZ' },
    { value: 'KZ', labelKey: 'country_KZ', disabled: true },
    { value: 'KG', labelKey: 'country_KG', disabled: true },
    { value: 'TJ', labelKey: 'country_TJ', disabled: true },
    { value: 'RU', labelKey: 'country_RU', disabled: true },
    { value: 'AE', labelKey: 'country_AE', disabled: true }
] as const;

export const TIMEZONES: readonly SelectOption[] = [
    { value: 'Asia/Tashkent', labelKey: 'tz_tashkent' },
    { value: 'Asia/Samarkand', labelKey: 'tz_samarkand' },
    { value: 'Asia/Almaty', labelKey: 'tz_almaty', disabled: true },
    { value: 'Asia/Bishkek', labelKey: 'tz_bishkek', disabled: true },
    { value: 'Asia/Dushanbe', labelKey: 'tz_dushanbe', disabled: true },
    { value: 'Europe/Moscow', labelKey: 'tz_moscow', disabled: true },
    { value: 'Asia/Dubai', labelKey: 'tz_dubai', disabled: true },
    { value: 'Asia/Tbilisi', labelKey: 'tz_tbilisi', disabled: true },
    { value: 'Asia/Yerevan', labelKey: 'tz_yerevan', disabled: true }
] as const;

export const CURRENCIES: readonly SelectOption[] = [
    { value: 'USD', labelKey: 'currency_usd' },
    { value: 'UZS', labelKey: 'currency_uzs' },
    { value: 'EUR', labelKey: 'currency_eur' },
    { value: 'RUB', labelKey: 'currency_rub' },
    { value: 'KZT', labelKey: 'currency_kzt' },
    { value: 'AED', labelKey: 'currency_aed' },
    { value: 'GBP', labelKey: 'currency_gbp' }
] as const;

export const PROPERTY_TYPES: readonly SelectOption[] = [
    { value: 'apartment', labelKey: 'property_type_apartment' },
    { value: 'hotel', labelKey: 'property_type_hotel' },
    { value: 'hostel', labelKey: 'property_type_hostel' },
    { value: 'camping', labelKey: 'property_type_camping' }
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number]['value'];

// All 12 regions + Tashkent City + Republic of Karakalpakstan.
export const REGIONS: { uz: readonly SelectOption[] } = {
    uz: [
        { value: 'tashkent_city', labelKey: 'region_tashkent_city' },
        { value: 'tashkent_region', labelKey: 'region_tashkent_region' },
        { value: 'samarkand_region', labelKey: 'region_samarkand_region' },
        { value: 'bukhara_region', labelKey: 'region_bukhara_region' },
        { value: 'fergana_region', labelKey: 'region_fergana_region' },
        { value: 'andijan_region', labelKey: 'region_andijan_region' },
        { value: 'namangan_region', labelKey: 'region_namangan_region' },
        { value: 'kashkadarya_region', labelKey: 'region_kashkadarya_region' },
        { value: 'surkhandarya_region', labelKey: 'region_surkhandarya_region' },
        { value: 'khorezm_region', labelKey: 'region_khorezm_region' },
        { value: 'navoi_region', labelKey: 'region_navoi_region' },
        { value: 'jizzakh_region', labelKey: 'region_jizzakh_region' },
        { value: 'sirdarya_region', labelKey: 'region_sirdarya_region' },
        { value: 'karakalpakstan_region', labelKey: 'region_karakalpakstan_region' }
    ]
};

// Cities per region (canonical list, current as of late 2025).
// Bo'stonliq (Bustonlik tumani) is included in tashkent_region.
export const CITIES_BY_REGION: Record<string, readonly SelectOption[]> = {
    tashkent_city: [{ value: 'tashkent', labelKey: 'city_tashkent' }],

    tashkent_region: [
        { value: 'chirchiq', labelKey: 'city_chirchiq' },
        { value: 'angren', labelKey: 'city_angren' },
        { value: 'almalyk', labelKey: 'city_almalyk' },
        { value: 'bekabad', labelKey: 'city_bekabad' },
        { value: 'nurafshon', labelKey: 'city_nurafshon' },
        { value: 'gazaalkent', labelKey: 'city_gazaalkent' },
        { value: 'yangiyol', labelKey: 'city_yangiyol' },
        { value: 'kuylyuk', labelKey: 'city_kuylyuk' },
        { value: 'pskent', labelKey: 'city_pskent' },
        { value: 'bostonliq', labelKey: 'city_bostonliq' }
    ],

    samarkand_region: [
        { value: 'samarkand', labelKey: 'city_samarkand' },
        { value: 'kattaqorgon', labelKey: 'city_kattaqorgon' },
        { value: 'urgut', labelKey: 'city_urgut' },
        { value: 'ishtixon', labelKey: 'city_ishtixon' },
        { value: 'jomboy', labelKey: 'city_jomboy' },
        { value: 'bulungur', labelKey: 'city_bulungur' },
        { value: 'paxtachi', labelKey: 'city_paxtachi' },
        { value: 'nurobod', labelKey: 'city_nurobod' }
    ],

    bukhara_region: [
        { value: 'bukhara', labelKey: 'city_bukhara' },
        { value: 'kogon', labelKey: 'city_kogon' },
        { value: 'gijduvon', labelKey: 'city_gijduvon' },
        { value: 'qorovulbozor', labelKey: 'city_qorovulbozor' },
        { value: 'olot', labelKey: 'city_olot' },
        { value: 'romitan', labelKey: 'city_romitan' },
        { value: 'vobkent', labelKey: 'city_vobkent' },
        { value: 'shofirkon', labelKey: 'city_shofirkon' }
    ],

    fergana_region: [
        { value: 'fergana', labelKey: 'city_fergana' },
        { value: 'qoqon', labelKey: 'city_qoqon' },
        { value: 'margilon', labelKey: 'city_margilon' },
        { value: 'quvasoy', labelKey: 'city_quvasoy' },
        { value: 'beshariq', labelKey: 'city_beshariq' },
        { value: 'rishton', labelKey: 'city_rishton' },
        { value: 'asaka', labelKey: 'city_asaka' },
        { value: 'toshloq', labelKey: 'city_toshloq' }
    ],

    andijan_region: [
        { value: 'andijan', labelKey: 'city_andijan' },
        { value: 'asaka', labelKey: 'city_asaka' },
        { value: 'xonabod', labelKey: 'city_xonabod' },
        { value: 'shahrixon', labelKey: 'city_shahrixon' },
        { value: 'marhamat', labelKey: 'city_marhamat' },
        { value: 'qorasuv', labelKey: 'city_qorasuv' },
        { value: 'boʻz', labelKey: 'city_boz' },
        { value: 'oltinariq', labelKey: 'city_oltinariq' }
    ],

    namangan_region: [
        { value: 'namangan', labelKey: 'city_namangan' },
        { value: 'chortoq', labelKey: 'city_chortoq' },
        { value: 'chust', labelKey: 'city_chust' },
        { value: 'pop', labelKey: 'city_pop' },
        { value: 'kosonsoy', labelKey: 'city_kosonsoy' },
        { value: 'uychi', labelKey: 'city_uychi' },
        { value: 'uchqorgon', labelKey: 'city_uchqorgon' },
        { value: 'mingbulok', labelKey: 'city_mingbulok' }
    ],

    kashkadarya_region: [
        { value: 'qarshi', labelKey: 'city_qarshi' },
        { value: 'shahrisabz', labelKey: 'city_shahrisabz' },
        { value: 'kitob', labelKey: 'city_kitob' },
        { value: 'muborak', labelKey: 'city_muborak' },
        { value: 'guzor', labelKey: 'city_guzor' },
        { value: 'kamashi', labelKey: 'city_kamashi' },
        { value: 'boshchorbogh', labelKey: 'city_boshchorbogh' },
        { value: 'dehqonobod', labelKey: 'city_dehqonobod' }
    ],

    surkhandarya_region: [
        { value: 'termiz', labelKey: 'city_termiz' },
        { value: 'denov', labelKey: 'city_denov' },
        { value: 'boysun', labelKey: 'city_boysun' },
        { value: 'shorchi', labelKey: 'city_shorchi' },
        { value: 'shargun', labelKey: 'city_shargun' },
        { value: 'qiziriq', labelKey: 'city_qiziriq' },
        { value: 'baysun', labelKey: 'city_baysun' },
        { value: 'kurgontepa', labelKey: 'city_kurgontepa' }
    ],

    khorezm_region: [
        { value: 'urganch', labelKey: 'city_urganch' },
        { value: 'xiva', labelKey: 'city_xiva' },
        { value: 'pitnak', labelKey: 'city_pitnak' },
        { value: 'shovot', labelKey: 'city_shovot' },
        { value: 'yangiarik', labelKey: 'city_yangiarik' },
        { value: 'qushkupir', labelKey: 'city_qushkupir' },
        { value: 'xazorasp', labelKey: 'city_xazorasp' },
        { value: 'gurlan', labelKey: 'city_gurlan' }
    ],

    navoi_region: [
        { value: 'navoiy', labelKey: 'city_navoiy' },
        { value: 'zarafshon', labelKey: 'city_zarafshon' },
        { value: 'nurota', labelKey: 'city_nurota' },
        { value: 'uchquduq', labelKey: 'city_uchquduq' },
        { value: 'navbahor', labelKey: 'city_navbahor' },
        { value: 'qiziltepa', labelKey: 'city_qiziltepa' },
        { value: 'karmana', labelKey: 'city_karmana' }
    ],

    jizzakh_region: [
        { value: 'jizzax', labelKey: 'city_jizzax' },
        { value: 'gallaorol', labelKey: 'city_gallaorol' },
        { value: 'zomin', labelKey: 'city_zomin' },
        { value: 'dostlik', labelKey: 'city_dostlik' },
        { value: 'arnasoy', labelKey: 'city_arnasoy' },
        { value: 'paxtakor', labelKey: 'city_paxtakor' },
        { value: 'forish', labelKey: 'city_forish' }
    ],

    sirdarya_region: [
        { value: 'gulistan', labelKey: 'city_gulistan' },
        { value: 'yangiyer', labelKey: 'city_yangiyer' },
        { value: 'shirin', labelKey: 'city_shirin' },
        { value: 'sardoba', labelKey: 'city_sardoba' },
        { value: 'baxt', labelKey: 'city_baxt' },
        { value: 'khavast', labelKey: 'city_khavast' },
        { value: 'miranzo', labelKey: 'city_miranzo' }
    ],

    karakalpakstan_region: [
        { value: 'nukus', labelKey: 'city_nukus' },
        { value: 'beruniy', labelKey: 'city_beruniy' },
        { value: 'turkulliston', labelKey: 'city_turkulliston' },
        { value: 'xojayli', labelKey: 'city_xojayli' },
        { value: 'chimboy', labelKey: 'city_chimboy' },
        { value: 'taxtakupir', labelKey: 'city_taxtakupir' },
        { value: 'qoratosh', labelKey: 'city_qoratosh' },
        { value: 'muynoq', labelKey: 'city_muynoq' }
    ]
} as const;
