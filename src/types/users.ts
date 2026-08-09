export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    lastLogin: string;
    status: string;
    companyId: string;
    companyName: string;
}

export interface UserById extends User {
    profilePicture: string;
    roleId: number;
}

export enum UserStatus {
    ALL = 'all',
    ACTIVE = 'active',
    INACTIVE = 'inactive'
}

export enum UserRole {
    ALL = 'all',
    SUPER_ADMIN = 'superadmin',
    ADMIN = 'admin',
    USER = 'user'
}
