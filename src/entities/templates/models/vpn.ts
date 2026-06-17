export type VpnUser = {
    email: string;
    login: string;
};

export type VpnHost = {
    roleName: string;
};

export type PostVpnAccessParams = {
    sender_email: string | null;
    remote_access: boolean;
    users: VpnUser[];
    hosts: VpnHost[];
};

export type PostVpnProlongationParams = {
    sender_email: string | null;
    request_id: string;
    users: VpnUser[];
};

export type PostVpnCloseParams = {
    sender_email: string | null;
    users: VpnUser[];
};
