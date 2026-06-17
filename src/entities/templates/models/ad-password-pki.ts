import type { MessageString } from '@/shared/api';

export type AdPasswordPkiServiceType = 'ad_password' | 'pki_qr';

export type PostAdPasswordPkiResetParams = {
    service_type: AdPasswordPkiServiceType;
    login: string;
    fullname: string;
    phone_number: string;
    check_account_status: boolean;
};

export type PostAdPasswordPkiCheckStatusParams = {
    login: string;
};

export type PostAdPasswordPkiResetResult = MessageString;

export type AdAccountStatus = 'active' | 'disabled' | 'locked' | 'not_found' | 'unknown';

export type PostAdPasswordPkiCheckStatusData = {
    login: string;
    status?: AdAccountStatus;
    is_active?: boolean;
    is_disabled?: boolean;
    is_locked?: boolean;
    details?: string;
};

export type PostAdPasswordPkiCheckStatusResult = {
    success: boolean;
    message: string;
    data?: PostAdPasswordPkiCheckStatusData;
};
