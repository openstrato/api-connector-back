"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualPaymentMethodService = void 0;
const BaseService_1 = require("../Common/BaseService");
// Surfaces the backend validation message (e.g. "bank details required") instead of the generic axios one.
const rethrowWithBackendMessage = (error) => {
    var _a, _b, _c;
    throw new Error((_c = (_b = (_a = error.response) === null || _a === void 0 ? void 0 : _a.data) === null || _b === void 0 ? void 0 : _b.message) !== null && _c !== void 0 ? _c : error.message);
};
class ManualPaymentMethodService extends BaseService_1.BaseService {
    constructor() {
        super(...arguments);
        this.baseUrl = `${this.params.extensionApiUrl}/manual-methods`;
        this.create = (createData) => __awaiter(this, void 0, void 0, function* () {
            try {
                return yield this.httpClient.post(this.baseUrl, createData, this.requestParams, {});
            }
            catch (error) {
                return rethrowWithBackendMessage(error);
            }
        });
        // The backend exposes PATCH here (BaseService.update posts)
        this.update = (entityId, updateData) => __awaiter(this, void 0, void 0, function* () {
            try {
                return yield this.httpClient.patch(`${this.baseUrl}/${entityId}`, updateData, this.requestParams, {});
            }
            catch (error) {
                return rethrowWithBackendMessage(error);
            }
        });
    }
}
exports.ManualPaymentMethodService = ManualPaymentMethodService;
