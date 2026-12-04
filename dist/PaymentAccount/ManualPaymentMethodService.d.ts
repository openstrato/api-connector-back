import { BaseService } from "../Common/BaseService";
export type ManualPaymentMethodType = 'BANK_TRANSFER' | 'CASH' | 'CUSTOM';
export interface ManualPaymentMethodConfigInterface {
    accountHolder?: string;
    iban?: string;
    bic?: string;
    paymentReference?: string;
}
export interface ManualPaymentMethodInterface {
    id: string;
    orgId: string;
    shopIds: string[];
    type: ManualPaymentMethodType;
    label: string;
    instructions?: string;
    config: ManualPaymentMethodConfigInterface;
    enabled: boolean;
    sortOrder: number;
}
export type ManualPaymentMethodWriteInterface = Partial<Omit<ManualPaymentMethodInterface, 'id' | 'orgId'>>;
export declare class ManualPaymentMethodService extends BaseService<ManualPaymentMethodInterface, ManualPaymentMethodWriteInterface, ManualPaymentMethodWriteInterface> {
    protected baseUrl: string;
    create: (createData: ManualPaymentMethodWriteInterface) => Promise<ManualPaymentMethodInterface>;
    update: (entityId: string, updateData: ManualPaymentMethodWriteInterface) => Promise<ManualPaymentMethodInterface>;
}
