import {
    VpnAccessFormValues,
    VpnProlongationFormValues,
    VpnCloseFormValues,
} from '@/features/templates/vpn';
import {
    PostVpnAccessParams,
    PostVpnProlongationParams,
    PostVpnCloseParams,
} from '@/entities/templates';

export const mapVpnAccessFormToApi = (v: VpnAccessFormValues): PostVpnAccessParams => ({
    sender_email: v.sender_email?.trim() || null,
    remote_access: !!v.remote_access,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
    hosts: v.hosts.map(h => ({ roleName: h.name })),
});

export const mapVpnProlongationFormToApi = (
    v: VpnProlongationFormValues
): PostVpnProlongationParams => ({
    sender_email: v.sender_email?.trim() || null,
    request_id: v.request_id,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
});

export const mapVpnCloseFormToApi = (v: VpnCloseFormValues): PostVpnCloseParams => ({
    sender_email: v.sender_email?.trim() || null,
    users: v.users.map(u => ({ email: u.email, login: u.login })),
});
