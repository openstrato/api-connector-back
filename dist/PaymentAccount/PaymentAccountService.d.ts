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
export interface StripeMethodSettingInterface {
    code: string;
    label: string;
    inStripe: boolean;
    offered: boolean;
    supported: boolean;
    warning?: string;
    dashboardUrl?: string;
}
export interface StripeMethodSettingsInterface {
    methods: StripeMethodSettingInterface[];
    wallets: {
        applePay: boolean;
        googlePay: boolean;
    };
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
    getMethods: (accountId: string, refresh?: boolean) => Promise<StripeMethodSettingsInterface>;
    updateMethods: (accountId: string, methods: Record<string, boolean>) => Promise<StripeMethodSettingsInterface>;
}
