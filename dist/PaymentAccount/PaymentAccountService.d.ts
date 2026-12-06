import { BaseService } from "../Common/BaseService";
export interface PaymentProviderAccountInterface {
    id: string;
    orgId: string;
    shopIds: string[];
    provider: string;
    linkMode: string;
    externalAccountId?: string;
    previousExternalAccountIds: string[];
    status: string;
    chargesEnabled: boolean;
    payoutsEnabled: boolean;
    detailsSubmitted: boolean;
    requirementsDue: string[];
    country?: string;
    defaultCurrency?: string;
    lastSyncedAt?: string;
}
export interface PaymentMethodSettingInterface {
    code: string;
    label: string;
    availableAtProvider: boolean;
    offered: boolean;
    supported: boolean;
    warning?: string;
    providerDashboardUrl?: string;
}
export interface PaymentMethodSettingsInterface {
    methods: PaymentMethodSettingInterface[];
    providerData?: Record<string, unknown>;
    methodsReadAt?: string;
    methodsReadFailed: boolean;
}
export declare class PaymentAccountService extends BaseService<PaymentProviderAccountInterface> {
    protected baseUrl: string;
    getStripeAuthorizeUrl: (shopIds: string[]) => Promise<{
        url: string;
    }>;
    getReconnectUrl: (accountId: string) => Promise<{
        url: string;
    }>;
    disconnect: (accountId: string) => Promise<PaymentProviderAccountInterface>;
    updateShopIds: (accountId: string, shopIds: string[]) => Promise<PaymentProviderAccountInterface>;
    getMethods: (accountId: string, refresh?: boolean) => Promise<PaymentMethodSettingsInterface>;
    updateMethods: (accountId: string, methods: Record<string, boolean>) => Promise<PaymentMethodSettingsInterface>;
}
