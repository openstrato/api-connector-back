import axios, { AxiosResponse } from 'axios'
import { URL, URLSearchParams } from 'url';

// Backend error bodies are either a plain string or { message }; passing the object straight to
// `new Error()` would give the useless message "[object Object]".
const errorMessageFrom = (error: any): string => {
    const data = error.response?.data
    if (typeof data === 'string' && data) return data
    if (data && typeof data.message === 'string') return data.message
    return error.message ?? String(error)
}

export default class HttpClient
{
    private defaultHeaders: any = {};
    private withCredentials: boolean = true;

    constructor(
        accessToken?: string,
        channelToken?: string,
    ) {
        if (accessToken && accessToken.length > 0) {
            this.defaultHeaders['Authorization'] = `Bearer ${accessToken}` // only set if not `withCredentials=true`
            this.withCredentials = false
        }

        if (channelToken && channelToken.length > 0) {
            this.defaultHeaders['channel-token'] = channelToken
            // this.withCredentials = false
        }
    }

    async get(url: string, params, headers = {})
    {        
        console.log('get YYY');
        
        const response: AxiosResponse = await axios.get(url, {
            withCredentials: this.withCredentials,
            params: params,
            headers: {
                ...headers,
                ...this.defaultHeaders,
            },
        })
        
        return response.data
    }

    async post(url: string, data, params, headers = {})
    {
        console.log('post XXX');
        
        try {
            const response: AxiosResponse = await axios.post(
                url,
                data,
                {
                    withCredentials: this.withCredentials,
                    headers: {
                        ...headers,
                        ...this.defaultHeaders,
                    },
                    params: params,
                }
            )

            return response.data;
        } catch (error) {            
            throw new Error(errorMessageFrom(error));
        }
    }

    async patch(url: string, data, params, headers = {})
    {
        try {
            const response: AxiosResponse = await axios.patch(
                url,
                data,
                {
                    withCredentials: this.withCredentials,
                    headers: {
                        ...headers,
                        ...this.defaultHeaders,
                    },
                    params: params,
                }
            )

            return response.data;
        } catch (error) {
            throw new Error(errorMessageFrom(error));
        }
    }

    async delete(url: string, params, headers = {})
    {
        const response: AxiosResponse = await axios.delete(url, {
            withCredentials: this.withCredentials,
            params: params,
            headers: {
                ...headers,
                ...this.defaultHeaders,
            },
        })

        return response.data;
    }

    generateUrl(url: string, params): string
    {
        const queryParams: URLSearchParams = new URLSearchParams(params);
        const urlInstance = new URL(url);
        urlInstance.search = queryParams.toString();
        return urlInstance.toString();
    }
}
