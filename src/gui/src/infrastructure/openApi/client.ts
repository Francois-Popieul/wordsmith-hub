import axios, { AxiosHeaders, type AxiosRequestConfig } from "axios";
import { configureSession } from "./authSession";
import * as generated from "./generated";
import { type FetcherResponse } from "./generated";

export const schemas = {
  AddressDto: generated.AddressDto,
  DirectCustomerDto: generated.DirectCustomerDto,
  EndCustomerDto: generated.EndCustomerDto,
  ProjectDto: generated.ProjectDto,
  WorkOrderDto: generated.WorkOrderDto,
  AddWorkOrderRequest: generated.AddWorkOrderRequest,
  ErrorResponse: generated.ErrorResponse,
  AppUserDto: generated.AppUserDto,
  Status: generated.Status,
  Service: generated.Service,
  UpdateRateRequest: generated.UpdateRateRequest,
  RateDto: generated.RateDto,
  AddRateRequest: generated.AddRateRequest,
  AddProjectRequest: generated.AddProjectRequest,
  UpdateProjectStatusRequest: generated.UpdateProjectStatusRequest,
  PricingUnit: generated.PricingUnit,
  LegalStatusType: generated.LegalStatusType,
  UpdateLegalStatusRequest: generated.UpdateLegalStatusRequest,
  LegalStatusDto: generated.LegalStatusDto,
  AddLegalStatusRequest: generated.AddLegalStatusRequest,
  TranslationLanguage: generated.TranslationLanguage,
  Address: generated.Address,
  UpdateFreelanceAddressRequest: generated.UpdateFreelanceAddressRequest,
  UpdateFreelanceLanguagesRequest: generated.UpdateFreelanceLanguagesRequest,
  UpdateFreelancePersonalDataRequest: generated.UpdateFreelancePersonalDataRequest,
  UpdateFreelanceServicesRequest: generated.UpdateFreelanceServicesRequest,
  ProfileDto: generated.ProfileDto,
  FreelanceDto: generated.FreelanceDto,
  DomainType: generated.DomainType,
  UpdateDirectCustomerRequest: generated.UpdateDirectCustomerRequest,
  GetAllDirectCustomersForAutocompleteRequest: generated.GetAllDirectCustomersForAutocompleteRequest,
  AddDirectCustomerRequest: generated.AddDirectCustomerRequest,
  Currency: generated.Currency,
  Country: generated.Country,
  UpdateBankAccountRequest: generated.UpdateBankAccountRequest,
  BankAccountDto: generated.BankAccountDto,
  AddBankAccountRequest: generated.AddBankAccountRequest,
  LoginUserRequest: generated.LoginUserRequest,
  NoContent: generated.NoContent,
  RegisterUserRequest: generated.RegisterUserRequest,
};

export type ApiClientOptions = {
  axiosConfig?: AxiosRequestConfig;
};

type AliasParams = {
  body?: unknown;
  pathParams?: Record<string, string | number>;
  query?: Record<string, unknown>;
};

type AxiosOverrides = RequestInit & { axiosConfig?: AxiosRequestConfig };

export function createApiClient(baseUrl: string, options?: ApiClientOptions) {
  const instance = axios.create({
    baseURL: baseUrl,
    withCredentials: true,
    ...options?.axiosConfig,
  });
  configureSession(instance, baseUrl);

  // typed-openapi requires an absolute URL; Axios resolves the path against its own baseURL.
  const apiBaseUrl = "http://localhost";
  const api = generated.createApiClient({
    fetch: async input => {
      const config = (input.overrides as AxiosOverrides | undefined)?.axiosConfig;
      const response = await instance.request({
        method: input.method,
        url: input.url.pathname,
        data: input.parameters?.body,
        params: input.parameters?.query,
        ...config,
      });
      const data = response.status === 204 ? undefined : response.data;
      const result: FetcherResponse = {
        ok: response.status >= 200 && response.status < 300,
        status: response.status,
        statusText: response.statusText,
        headers: {
          get: name => {
            const value = response.headers instanceof AxiosHeaders
              ? response.headers.get(name)
              : response.headers[name.toLowerCase()];
            return value?.toString() ?? null;
          },
        },
        json: async () => data,
        text: async () => typeof data === "string" ? data : JSON.stringify(data),
        arrayBuffer: async () => {
          if (data instanceof ArrayBuffer) return data;
          throw new Error("Response is not an ArrayBuffer");
        },
        clone: () => result,
      };
      return result;
    },
    parseResponseData: response => response.json(),
  }, apiBaseUrl);

  return {
    instance,
    "GetWorkOrderEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/work-order/{workOrderId}", requestParams);
    },
    "GetAllWorkOrdersEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/work-orders", requestParams);
    },
    "AddWorkOrderEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/work-order", requestParams);
    },
    "GetUserEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/user/{userId}", requestParams);
    },
    "GetAllInvoiceStatusesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/invoice-statuses", requestParams);
    },
    "GetAllProjectStatusesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/project-statuses", requestParams);
    },
    "GetAllWorkOrderStatusesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/workorder-statuses", requestParams);
    },
    "GetAllServicesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/services", requestParams);
    },
    "UpdateRateEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/rate/{rateId}", requestParams);
    },
    "DeleteRateEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["delete"]["/rate/{rateId}"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("delete", "/rate/{rateId}", requestParams);
    },
    "GetAllRatesByCustomerIdEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/rates/directcustomer/{directCustomerId}", requestParams);
    },
    "GetAllRatesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/rates", requestParams);
    },
    "AddRateEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/rate", requestParams);
    },
    "UpdateProjectEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/project/{projectId}", requestParams);
    },
    "DeleteProjectEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["delete"]["/project/{projectId}"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("delete", "/project/{projectId}", requestParams);
    },
    "UpdateProjectStatusEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/project/{projectId}/status", requestParams);
    },
    "GetAllProjectsByDirectCustomerEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/projects/directcustomer/{directCustomerId}", requestParams);
    },
    "GetAllProjectsEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/projects", requestParams);
    },
    "AddProjectEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/project", requestParams);
    },
    "GetAllPricingUnitsEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/pricing-units", requestParams);
    },
    "GetAllLegalStatusTypesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/legal-status-types", requestParams);
    },
    "UpdateLegalStatusEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/legalstatus/{legalStatusId}", requestParams);
    },
    "DeleteLegalStatusEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["delete"]["/legalstatus/{legalStatusId}"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("delete", "/legalstatus/{legalStatusId}", requestParams);
    },
    "GetAllLegalStatusesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/legalstatuses", requestParams);
    },
    "AddLegalStatusEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/legalstatus", requestParams);
    },
    "GetAllLanguagesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/languages", requestParams);
    },
    "UpdateFreelanceAddressEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/freelance/{freelanceId}/address", requestParams);
    },
    "UpdateFreelanceLanguagesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/freelance/{freelanceId}/languages", requestParams);
    },
    "UpdateFreelancePersonalDataEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/freelance/{freelanceId}/personaldata", requestParams);
    },
    "UpdateFreelanceServicesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/freelance/{freelanceId}/services", requestParams);
    },
    "GetFreelanceEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/freelance", requestParams);
    },
    "GetAllFreelancesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/freelances", requestParams);
    },
    "DeleteFreelanceEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["delete"]["/freelance/{freelanceId}"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("delete", "/freelance/{freelanceId}", requestParams);
    },
    "GetAllDomainTypesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/domain-types", requestParams);
    },
    "UpdateDirectCustomerEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/directcustomer/{directCustomerId}", requestParams);
    },
    "GetDirectCustomerEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/directcustomer/{directCustomerId}", requestParams);
    },
    "DeleteDirectCustomerEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["delete"]["/directcustomer/{directCustomerId}"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("delete", "/directcustomer/{directCustomerId}", requestParams);
    },
    "GetAllDirectCustomersEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/directcustomers", requestParams);
    },
    "GetAllDirectCustomersForAutocompleteEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/directcustomerlist", requestParams);
    },
    "AddDirectCustomerEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/directcustomer", requestParams);
    },
    "GetAllCurrenciesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/currencies", requestParams);
    },
    "GetAllCountriesEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/countries", requestParams);
    },
    "UpdateBankAccountEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/bankaccount/{bankAccountId}", requestParams);
    },
    "DeleteBankAccountEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["delete"]["/bankaccount/{bankAccountId}"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("delete", "/bankaccount/{bankAccountId}", requestParams);
    },
    "UpdateDefaultBankAccountEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("put", "/bankaccount/default/{bankAccountId}", requestParams);
    },
    "GetAllBankAccountsEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("get", "/bankaccounts", requestParams);
    },
    "AddBankAccountEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/bankaccount", requestParams);
    },
    "LoginUserEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["post"]["/auth/login"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/auth/login", requestParams);
    },
    "LogoutUserEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/auth/logout", requestParams);
    },
    "RefreshAccessTokenEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig): Promise<generated.InferSuccessData<typeof generated.EndpointByMethod["post"]["/auth/refresh"]> | void> => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/auth/refresh", requestParams);
    },
    "RegisterUserEndpoint": (params: AliasParams = {}, config?: AxiosRequestConfig) => {
      const overrides: AxiosOverrides = { axiosConfig: config };
      // Preserve the existing permissive alias parameters while typed-openapi validates outputs.
      const requestParams = {
        body: params.body as never,
        path: params.pathParams as never,
        query: params.query as never,
        overrides,
        withResponse: false as const,
      };
      return api.request("post", "/auth/register", requestParams);
    },
  };
}

export function getTagByAlias(alias: string): string | undefined {
  const endpointMap: Record<string, string> = {
    "GetWorkOrderEndpoint": "work-order",
    "GetAllWorkOrdersEndpoint": "work-orders",
    "AddWorkOrderEndpoint": "work-order",
    "GetUserEndpoint": "user",
    "GetAllInvoiceStatusesEndpoint": "statuses",
    "GetAllProjectStatusesEndpoint": "statuses",
    "GetAllWorkOrderStatusesEndpoint": "statuses",
    "GetAllServicesEndpoint": "services",
    "UpdateRateEndpoint": "rate",
    "DeleteRateEndpoint": "rate",
    "GetAllRatesByCustomerIdEndpoint": "rates",
    "GetAllRatesEndpoint": "rates",
    "AddRateEndpoint": "rate",
    "UpdateProjectEndpoint": "project",
    "DeleteProjectEndpoint": "project",
    "UpdateProjectStatusEndpoint": "project",
    "GetAllProjectsByDirectCustomerEndpoint": "projects",
    "GetAllProjectsEndpoint": "projects",
    "AddProjectEndpoint": "project",
    "GetAllPricingUnitsEndpoint": "pricing-units",
    "GetAllLegalStatusTypesEndpoint": "legal-status-types",
    "UpdateLegalStatusEndpoint": "legalstatus",
    "DeleteLegalStatusEndpoint": "legalstatus",
    "GetAllLegalStatusesEndpoint": "legalstatus",
    "AddLegalStatusEndpoint": "legalstatus",
    "GetAllLanguagesEndpoint": "languages",
    "UpdateFreelanceAddressEndpoint": "freelance",
    "UpdateFreelanceLanguagesEndpoint": "freelance",
    "UpdateFreelancePersonalDataEndpoint": "freelance",
    "UpdateFreelanceServicesEndpoint": "freelance",
    "GetFreelanceEndpoint": "freelance",
    "GetAllFreelancesEndpoint": "freelance",
    "DeleteFreelanceEndpoint": "freelance",
    "GetAllDomainTypesEndpoint": "domain-types",
    "UpdateDirectCustomerEndpoint": "directcustomer",
    "GetDirectCustomerEndpoint": "directcustomer",
    "DeleteDirectCustomerEndpoint": "directcustomer",
    "GetAllDirectCustomersEndpoint": "directcustomer",
    "GetAllDirectCustomersForAutocompleteEndpoint": "directcustomer",
    "AddDirectCustomerEndpoint": "directcustomer",
    "GetAllCurrenciesEndpoint": "currencies",
    "GetAllCountriesEndpoint": "countries",
    "UpdateBankAccountEndpoint": "bankaccount",
    "DeleteBankAccountEndpoint": "bankaccount",
    "UpdateDefaultBankAccountEndpoint": "bankaccount",
    "GetAllBankAccountsEndpoint": "bankaccount",
    "AddBankAccountEndpoint": "bankaccount",
    "LoginUserEndpoint": "authentication",
    "LogoutUserEndpoint": "authentication",
    "RefreshAccessTokenEndpoint": "authentication",
    "RegisterUserEndpoint": "authentication",
  };
  return endpointMap[alias];
}
