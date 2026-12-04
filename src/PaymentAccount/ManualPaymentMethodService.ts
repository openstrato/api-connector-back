import { BaseService } from "../Common/BaseService";

export type ManualPaymentMethodType = 'BANK_TRANSFER' | 'CASH' | 'CUSTOM';

export interface ManualPaymentMethodConfigInterface
{
    accountHolder?: string;
    iban?: string;
    bic?: string;
    paymentReference?: string;
}

export interface ManualPaymentMethodInterface
{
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

// Surfaces the backend validation message (e.g. "bank details required") instead of the generic axios one.
const rethrowWithBackendMessage = (error: any): never => {
    throw new Error(error.response?.data?.message ?? error.message)
}

export class ManualPaymentMethodService extends BaseService<ManualPaymentMethodInterface, ManualPaymentMethodWriteInterface, ManualPaymentMethodWriteInterface>
{
    protected baseUrl = `${this.params.extensionApiUrl}/manual-methods`;

    create = async(createData: ManualPaymentMethodWriteInterface): Promise<ManualPaymentMethodInterface> => {
        try {
            return await this.httpClient.post(this.baseUrl, createData, this.requestParams, {})
        } catch (error: any) {
            return rethrowWithBackendMessage(error)
        }
    }

    // The backend exposes PATCH here (BaseService.update posts)
    update = async(entityId: string, updateData: ManualPaymentMethodWriteInterface): Promise<ManualPaymentMethodInterface> => {
        try {
            return await this.httpClient.patch(`${this.baseUrl}/${entityId}`, updateData, this.requestParams, {})
        } catch (error: any) {
            return rethrowWithBackendMessage(error)
        }
    }
}
