export interface CustomError extends Error {
    message: string;
    statusCode: number | string | undefined;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
    user: {
        id: number;
        first_name: string;
        last_name: string;
        phone_number: string;
        is_staff: boolean;
        is_delivery: boolean;
    };
}

export interface LoginRequest {
    phone_number: string;
    password: string;
}
export interface NotifSubscribeRequest {
    token: string;
}

export interface SignupRequest {
    first_name: string;
    last_name: string;
    phone_number: string;
    password: string;
}

export interface AddressData {
    id?: number;
    name?: string;
    location_url?: string;
    building?: string;
    area?: string;
    floor?: string;
    apartment_no?: string;
}

export interface UserInfo {
    firstName?: string;
    lastName?: string;
    phone?: string;
}

export interface RequestDetails {
    id: number;
    request_no: string;
    user_id: number;
    address_id: number;
    service_id: number;
    status: StatusEnum;
    created_at: string;
    updated_at: string;
    user: {
        id: number;
        first_name: string;
        last_name: string;
        phone_number: string;
        is_staff: boolean;
        is_delivery: boolean;
    };
    address: {
        id: number;
        name: string;
        location_url: string;
        area: string;
        building: string;
        floor: string;
        apartment_no: string;
    };
    service: {
        id: number;
        name: string;
        rate: number;
        description: string;
    };
}

export interface RequestResponse {
    total: number;
    content: RequestDetails[];
}

export enum StatusEnum {
    pending = "pending",
    confirmed = "confirmed",
    collected = "collected",
    inProgress = "in_progress",
    ready = "ready",
    onDelivery = "on_delivery",
    delivered = "delivered",
    cancelled = "cancelled",
    outOfRange = "out_of_range",
}

export interface Service {
    id: number;
    name: string;
    rate: number;
    description: string;
}

export interface SignUpForm extends UserInfo {
    password?: string;
    confirmPassword?: string;
}

export interface Category {
    id: number;
    name: string;
    icon: string;
}

export interface SubCategory {
    id: number;
    name: string;
    icon: string;
    category_id: number;
}

export interface Product {
    id: number;
    name: string;
    icon: string;
    price: number;
    sub_category_id: number;
}
