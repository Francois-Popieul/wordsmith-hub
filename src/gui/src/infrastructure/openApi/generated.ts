/* eslint-disable @typescript-eslint/no-empty-object-type */

  import { z } from "zod";

// <Schemas>
export type AddressDto = z.infer<typeof AddressDto>;
export const AddressDto = z.object({ streetInfo: z.string(), addressComplement: z.string().nullable().optional(), postCode: z.string(), city: z.string(), state: z.string().nullable(), countryId: z.number().int() });

export type DirectCustomerDto = z.infer<typeof DirectCustomerDto>;
export const DirectCustomerDto = z.object({ id: z.string(), name: z.string(), code: z.string(), phone: z.string().nullable().optional(), email: z.string(), address: AddressDto, siretOrSiren: z.string().nullable().optional(), paymentDelay: z.number().int(), currencyId: z.number().int(), statusId: z.number().int() });

export type EndCustomerDto = z.infer<typeof EndCustomerDto>;
export const EndCustomerDto = z.object({ id: z.string(), name: z.string(), statusId: z.number().int() });

export type ProjectDto = z.infer<typeof ProjectDto>;
export const ProjectDto = z.object({ id: z.string(), name: z.string(), domain: z.string(), description: z.string().nullable().optional(), endCustomer: EndCustomerDto.nullable().optional(), directCustomers: z.array(DirectCustomerDto), statusId: z.number().int().optional() });

export type WorkOrderDto = z.infer<typeof WorkOrderDto>;
export const WorkOrderDto = z.object({ id: z.string(), reference: z.string(), directCustomer: DirectCustomerDto, project: ProjectDto, startDate: z.iso.datetime({ offset: true }), deliveryDate: z.iso.datetime({ offset: true }), statusId: z.number().int() });

export type AddWorkOrderRequest = z.infer<typeof AddWorkOrderRequest>;
export const AddWorkOrderRequest = z.object({ reference: z.string().min(0).max(50), projectId: z.string().min(1), directCustomerId: z.string().min(1), startDate: z.iso.datetime({ offset: true }).min(1), deliveryDate: z.iso.datetime({ offset: true }).min(1), description: z.string().min(0).max(1000).nullable().optional() });

export type ErrorResponse = z.infer<typeof ErrorResponse>;
export const ErrorResponse = z.object({ statusCode: z.number().int().default(400), message: z.string().default("One or more errors occurred!"), errors: z.record(z.string(), z.array(z.string())) }).partial();

export type AppUserDto = z.infer<typeof AppUserDto>;
export const AppUserDto = z.object({ id: z.string(), firstName: z.string().nullable().optional(), lastName: z.string().nullable().optional(), email: z.string(), userName: z.string(), phoneNumber: z.string().nullable().optional() });

export type Status = z.infer<typeof Status>;
export const Status = z.object({ id: z.number().int(), name: z.string(), category: z.string() });

export type Service = z.infer<typeof Service>;
export const Service = z.object({ id: z.number().int(), name: z.string() });

export type UpdateRateRequest = z.infer<typeof UpdateRateRequest>;
export const UpdateRateRequest = z.object({ unitPrice: z.number().gt(0), unit: z.string().min(0).max(20), sourceLanguageId: z.number().int().gt(0), targetLanguageId: z.number().int().gt(0), serviceId: z.number().int().gt(0), directCustomerId: z.string().optional() });

export type RateDto = z.infer<typeof RateDto>;
export const RateDto = z.object({ id: z.string(), unitPrice: z.number(), unit: z.string(), sourceLanguageId: z.number().int(), targetLanguageId: z.number().int(), serviceId: z.number().int(), directCustomerId: z.string(), averageRate: z.number(), highestRate: z.number(), lowestRate: z.number() });

export type AddRateRequest = z.infer<typeof AddRateRequest>;
export const AddRateRequest = z.object({ unitPrice: z.number().gt(0), unit: z.string().min(0).max(20), sourceLanguageId: z.number().int().gt(0), targetLanguageId: z.number().int().gt(0), serviceId: z.number().int().gt(0), directCustomerId: z.string().optional() });

export type AddProjectRequest = z.infer<typeof AddProjectRequest>;
export const AddProjectRequest = z.object({ name: z.string().min(0).max(150), domain: z.string().min(0).max(100), description: z.string().min(0).max(1000).nullable().optional(), directCustomerIds: z.array(z.string()), endCustomerName: z.string().nullable().optional() });

export type UpdateProjectStatusRequest = z.infer<typeof UpdateProjectStatusRequest>;
export const UpdateProjectStatusRequest = z.object({ statusId: z.number().int().min(30).max(31) });

export type PricingUnit = z.infer<typeof PricingUnit>;
export const PricingUnit = z.object({ id: z.number().int(), name: z.string(), code: z.string() });

export type LegalStatusType = z.infer<typeof LegalStatusType>;
export const LegalStatusType = z.object({ id: z.number().int(), name: z.string(), code: z.string() });

export type UpdateLegalStatusRequest = z.infer<typeof UpdateLegalStatusRequest>;
export const UpdateLegalStatusRequest = z.object({ legalStatusTypeId: z.number().int(), siret: z.string().min(0).max(14).nullable().optional(), vatNumber: z.string().min(0).max(13).nullable().optional(), vatExemption: z.boolean().optional(), vatRate: z.number().min(0).nullable().optional(), taxDeductionExemption: z.boolean().optional(), validFrom: z.iso.datetime({ offset: true }).optional(), validTo: z.iso.datetime({ offset: true }).nullable().optional() });

export type LegalStatusDto = z.infer<typeof LegalStatusDto>;
export const LegalStatusDto = z.object({ id: z.string(), legalStatusType: LegalStatusType.nullable().optional(), siret: z.string().nullable().optional(), vatNumber: z.string().nullable().optional(), vatExemption: z.boolean(), vatRate: z.number().nullable().optional(), taxDeductionExemption: z.boolean(), validFrom: z.iso.datetime({ offset: true }), validTo: z.iso.datetime({ offset: true }).nullable().optional() });

export type AddLegalStatusRequest = z.infer<typeof AddLegalStatusRequest>;
export const AddLegalStatusRequest = z.object({ legalStatusTypeId: z.number().int(), siret: z.string().min(0).max(14).nullable().optional(), vatNumber: z.string().min(0).max(13).nullable().optional(), vatExemption: z.boolean().optional(), vatRate: z.number().min(0).nullable().optional(), taxDeductionExemption: z.boolean().optional(), validFrom: z.iso.datetime({ offset: true }).optional(), validTo: z.iso.datetime({ offset: true }).nullable().optional() });

export type TranslationLanguage = z.infer<typeof TranslationLanguage>;
export const TranslationLanguage = z.object({ id: z.number().int(), name: z.string(), code: z.string() });

export type Address = z.infer<typeof Address>;
export const Address = z.object({ streetInfo: z.string().min(0).max(255), addressComplement: z.string().min(0).max(255).nullable().optional(), postCode: z.string().min(0).max(10), city: z.string().min(0).max(100), state: z.string().min(0).max(50).nullable().optional(), countryId: z.number().int() });

export type UpdateFreelanceAddressRequest = z.infer<typeof UpdateFreelanceAddressRequest>;
export const UpdateFreelanceAddressRequest = z.object({ address: Address });

export type UpdateFreelanceLanguagesRequest = z.infer<typeof UpdateFreelanceLanguagesRequest>;
export const UpdateFreelanceLanguagesRequest = z.object({ sourceLanguageIds: z.array(z.number().int()), targetLanguageIds: z.array(z.number().int()) });

export type UpdateFreelancePersonalDataRequest = z.infer<typeof UpdateFreelancePersonalDataRequest>;
export const UpdateFreelancePersonalDataRequest = z.object({ firstName: z.string().min(0).max(50), lastName: z.string().min(0).max(100), email: z.email().min(0).max(255).regex(new RegExp("^[^@]+@[^@]+$")), phone: z.string().min(0).max(20).nullable().optional() });

export type UpdateFreelanceServicesRequest = z.infer<typeof UpdateFreelanceServicesRequest>;
export const UpdateFreelanceServicesRequest = z.object({ serviceIds: z.array(z.number().int()) });

export type ProfileDto = z.infer<typeof ProfileDto>;
export const ProfileDto = z.object({ id: z.string(), firstName: z.string(), lastName: z.string(), phone: z.string().nullable().optional(), email: z.string(), address: AddressDto.nullable(), statusId: z.number().int(), sourceLanguages: z.array(TranslationLanguage), targetLanguages: z.array(TranslationLanguage), services: z.array(Service) });

export type FreelanceDto = z.infer<typeof FreelanceDto>;
export const FreelanceDto = z.object({ id: z.string(), firstName: z.string(), lastName: z.string(), phone: z.string().nullable().optional(), email: z.string(), address: AddressDto.nullable(), statusId: z.number().int() });

export type DomainType = z.infer<typeof DomainType>;
export const DomainType = z.object({ id: z.number().int(), name: z.string(), code: z.string() });

export type UpdateDirectCustomerRequest = z.infer<typeof UpdateDirectCustomerRequest>;
export const UpdateDirectCustomerRequest = z.object({ name: z.string().min(0).max(150), code: z.string().min(0).max(5), phone: z.string().min(0).max(20).nullable().optional(), email: z.email().min(0).max(255).regex(new RegExp("^[^@]+@[^@]+$")), address: Address, siretOrSiren: z.string().min(0).max(15).nullable().optional(), paymentDelay: z.number().int(), currencyId: z.number().int() });

export type GetAllDirectCustomersForAutocompleteRequest = z.infer<typeof GetAllDirectCustomersForAutocompleteRequest>;
export const GetAllDirectCustomersForAutocompleteRequest = z.object({  });

export type AddDirectCustomerRequest = z.infer<typeof AddDirectCustomerRequest>;
export const AddDirectCustomerRequest = z.object({ name: z.string().min(0).max(150), code: z.string().min(0).max(5), phone: z.string().min(0).max(20).nullable().optional(), email: z.email().min(0).max(255).regex(new RegExp("^[^@]+@[^@]+$")), address: Address, siretOrSiren: z.string().min(0).max(15).nullable().optional(), paymentDelay: z.number().int(), currencyId: z.number().int() });

export type Currency = z.infer<typeof Currency>;
export const Currency = z.object({ id: z.number().int(), name: z.string(), code: z.string(), symbol: z.string() });

export type Country = z.infer<typeof Country>;
export const Country = z.object({ id: z.number().int(), name: z.string(), code: z.string(), isEuropeanUnionMember: z.boolean() });

export type UpdateBankAccountRequest = z.infer<typeof UpdateBankAccountRequest>;
export const UpdateBankAccountRequest = z.object({ label: z.string().min(0).max(100), bankName: z.string().min(0).max(100), accountHolderName: z.string().min(0).max(100), iban: z.string().min(34).max(34), bic: z.string().min(11).max(11) });

export type BankAccountDto = z.infer<typeof BankAccountDto>;
export const BankAccountDto = z.object({ id: z.string(), label: z.string(), bankName: z.string(), accountHolderName: z.string(), iban: z.string(), bic: z.string(), isDefault: z.boolean().optional() });

export type AddBankAccountRequest = z.infer<typeof AddBankAccountRequest>;
export const AddBankAccountRequest = z.object({ label: z.string().min(0).max(100), bankName: z.string().min(0).max(100), accountHolderName: z.string().min(0).max(100), iban: z.string().min(34).max(34), bic: z.string().min(11).max(11) });

export type LoginUserRequest = z.infer<typeof LoginUserRequest>;
export const LoginUserRequest = z.object({ email: z.email().min(0).max(255).regex(new RegExp("^[^@]+@[^@]+$")), password: z.string().min(0).max(255) });

export type NoContent = z.infer<typeof NoContent>;
export const NoContent = z.object({  });

export type RegisterUserRequest = z.infer<typeof RegisterUserRequest>;
export const RegisterUserRequest = z.object({ firstName: z.string().min(0).max(50).nullable().optional(), lastName: z.string().min(0).max(100).nullable().optional(), email: z.email().min(0).max(255).regex(new RegExp("^[^@]+@[^@]+$")), password: z.string().min(12).max(255), passwordConfirmation: z.string().nullable().optional() });

// </Schemas>

// <Endpoints>
export type get_GetWorkOrderEndpoint = typeof get_GetWorkOrderEndpoint;
export const get_GetWorkOrderEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/work-order/{workOrderId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ workOrderId: z.string() }) },
  responses: { 200: WorkOrderDto, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllWorkOrdersEndpoint = typeof get_GetAllWorkOrdersEndpoint;
export const get_GetAllWorkOrdersEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/work-orders"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(WorkOrderDto), 401: z.unknown(), 403: z.unknown() },
};

export type post_AddWorkOrderEndpoint = typeof post_AddWorkOrderEndpoint;
export const post_AddWorkOrderEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/work-order"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: AddWorkOrderRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetUserEndpoint = typeof get_GetUserEndpoint;
export const get_GetUserEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/user/{userId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ userId: z.string() }) },
  responses: { 200: AppUserDto, 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllInvoiceStatusesEndpoint = typeof get_GetAllInvoiceStatusesEndpoint;
export const get_GetAllInvoiceStatusesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/invoice-statuses"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(Status), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllProjectStatusesEndpoint = typeof get_GetAllProjectStatusesEndpoint;
export const get_GetAllProjectStatusesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/project-statuses"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(Status), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllWorkOrderStatusesEndpoint = typeof get_GetAllWorkOrderStatusesEndpoint;
export const get_GetAllWorkOrderStatusesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/workorder-statuses"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(Status), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllServicesEndpoint = typeof get_GetAllServicesEndpoint;
export const get_GetAllServicesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/services"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(Service), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateRateEndpoint = typeof put_UpdateRateEndpoint;
export const put_UpdateRateEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/rate/{rateId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ rateId: z.string() }), body: UpdateRateRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type delete_DeleteRateEndpoint = typeof delete_DeleteRateEndpoint;
export const delete_DeleteRateEndpoint = {
  method: z.literal("DELETE"),
  path: z.literal("/rate/{rateId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ rateId: z.string() }) },
  responses: { 204: z.unknown(), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllRatesByCustomerIdEndpoint = typeof get_GetAllRatesByCustomerIdEndpoint;
export const get_GetAllRatesByCustomerIdEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/rates/directcustomer/{directCustomerId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ directCustomerId: z.string() }) },
  responses: { 200: z.array(RateDto), 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllRatesEndpoint = typeof get_GetAllRatesEndpoint;
export const get_GetAllRatesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/rates"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(RateDto), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type post_AddRateEndpoint = typeof post_AddRateEndpoint;
export const post_AddRateEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/rate"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: AddRateRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type put_UpdateProjectEndpoint = typeof put_UpdateProjectEndpoint;
export const put_UpdateProjectEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/project/{projectId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ projectId: z.string() }), body: AddProjectRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type delete_DeleteProjectEndpoint = typeof delete_DeleteProjectEndpoint;
export const delete_DeleteProjectEndpoint = {
  method: z.literal("DELETE"),
  path: z.literal("/project/{projectId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ projectId: z.string() }) },
  responses: { 204: z.unknown(), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateProjectStatusEndpoint = typeof put_UpdateProjectStatusEndpoint;
export const put_UpdateProjectStatusEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/project/{projectId}/status"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ projectId: z.string() }), body: UpdateProjectStatusRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllProjectsByDirectCustomerEndpoint = typeof get_GetAllProjectsByDirectCustomerEndpoint;
export const get_GetAllProjectsByDirectCustomerEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/projects/directcustomer/{directCustomerId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ directCustomerId: z.string() }) },
  responses: { 200: z.array(ProjectDto), 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllProjectsEndpoint = typeof get_GetAllProjectsEndpoint;
export const get_GetAllProjectsEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/projects"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(ProjectDto), 401: z.unknown(), 403: z.unknown() },
};

export type post_AddProjectEndpoint = typeof post_AddProjectEndpoint;
export const post_AddProjectEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/project"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: AddProjectRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllPricingUnitsEndpoint = typeof get_GetAllPricingUnitsEndpoint;
export const get_GetAllPricingUnitsEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/pricing-units"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(PricingUnit), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllLegalStatusTypesEndpoint = typeof get_GetAllLegalStatusTypesEndpoint;
export const get_GetAllLegalStatusTypesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/legal-status-types"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(LegalStatusType), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateLegalStatusEndpoint = typeof put_UpdateLegalStatusEndpoint;
export const put_UpdateLegalStatusEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/legalstatus/{legalStatusId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ legalStatusId: z.string() }), body: UpdateLegalStatusRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type delete_DeleteLegalStatusEndpoint = typeof delete_DeleteLegalStatusEndpoint;
export const delete_DeleteLegalStatusEndpoint = {
  method: z.literal("DELETE"),
  path: z.literal("/legalstatus/{legalStatusId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ legalStatusId: z.string() }) },
  responses: { 204: z.unknown(), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllLegalStatusesEndpoint = typeof get_GetAllLegalStatusesEndpoint;
export const get_GetAllLegalStatusesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/legalstatuses"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(LegalStatusDto), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type post_AddLegalStatusEndpoint = typeof post_AddLegalStatusEndpoint;
export const post_AddLegalStatusEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/legalstatus"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: AddLegalStatusRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllLanguagesEndpoint = typeof get_GetAllLanguagesEndpoint;
export const get_GetAllLanguagesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/languages"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(TranslationLanguage), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateFreelanceAddressEndpoint = typeof put_UpdateFreelanceAddressEndpoint;
export const put_UpdateFreelanceAddressEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/freelance/{freelanceId}/address"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ freelanceId: z.string() }), body: UpdateFreelanceAddressRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type put_UpdateFreelanceLanguagesEndpoint = typeof put_UpdateFreelanceLanguagesEndpoint;
export const put_UpdateFreelanceLanguagesEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/freelance/{freelanceId}/languages"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ freelanceId: z.string() }), body: UpdateFreelanceLanguagesRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type put_UpdateFreelancePersonalDataEndpoint = typeof put_UpdateFreelancePersonalDataEndpoint;
export const put_UpdateFreelancePersonalDataEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/freelance/{freelanceId}/personaldata"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ freelanceId: z.string() }), body: UpdateFreelancePersonalDataRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type put_UpdateFreelanceServicesEndpoint = typeof put_UpdateFreelanceServicesEndpoint;
export const put_UpdateFreelanceServicesEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/freelance/{freelanceId}/services"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ freelanceId: z.string() }), body: UpdateFreelanceServicesRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetFreelanceEndpoint = typeof get_GetFreelanceEndpoint;
export const get_GetFreelanceEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/freelance"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: ProfileDto, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllFreelancesEndpoint = typeof get_GetAllFreelancesEndpoint;
export const get_GetAllFreelancesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/freelances"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(FreelanceDto), 401: z.unknown(), 403: z.unknown() },
};

export type delete_DeleteFreelanceEndpoint = typeof delete_DeleteFreelanceEndpoint;
export const delete_DeleteFreelanceEndpoint = {
  method: z.literal("DELETE"),
  path: z.literal("/freelance/{freelanceId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ freelanceId: z.string() }) },
  responses: { 204: z.unknown(), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllDomainTypesEndpoint = typeof get_GetAllDomainTypesEndpoint;
export const get_GetAllDomainTypesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/domain-types"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(DomainType), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateDirectCustomerEndpoint = typeof put_UpdateDirectCustomerEndpoint;
export const put_UpdateDirectCustomerEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/directcustomer/{directCustomerId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ directCustomerId: z.string() }), body: UpdateDirectCustomerRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetDirectCustomerEndpoint = typeof get_GetDirectCustomerEndpoint;
export const get_GetDirectCustomerEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/directcustomer/{directCustomerId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ directCustomerId: z.string() }) },
  responses: { 200: DirectCustomerDto, 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type delete_DeleteDirectCustomerEndpoint = typeof delete_DeleteDirectCustomerEndpoint;
export const delete_DeleteDirectCustomerEndpoint = {
  method: z.literal("DELETE"),
  path: z.literal("/directcustomer/{directCustomerId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ directCustomerId: z.string() }) },
  responses: { 204: z.unknown(), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllDirectCustomersEndpoint = typeof get_GetAllDirectCustomersEndpoint;
export const get_GetAllDirectCustomersEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/directcustomers"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(DirectCustomerDto), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllDirectCustomersForAutocompleteEndpoint = typeof get_GetAllDirectCustomersForAutocompleteEndpoint;
export const get_GetAllDirectCustomersForAutocompleteEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/directcustomerlist"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { query: z.object({ userInput: z.string() }) },
  responses: { 200: z.array(z.string()), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type post_AddDirectCustomerEndpoint = typeof post_AddDirectCustomerEndpoint;
export const post_AddDirectCustomerEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/directcustomer"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: AddDirectCustomerRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllCurrenciesEndpoint = typeof get_GetAllCurrenciesEndpoint;
export const get_GetAllCurrenciesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/currencies"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(Currency), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type get_GetAllCountriesEndpoint = typeof get_GetAllCountriesEndpoint;
export const get_GetAllCountriesEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/countries"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(Country), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateBankAccountEndpoint = typeof put_UpdateBankAccountEndpoint;
export const put_UpdateBankAccountEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/bankaccount/{bankAccountId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ bankAccountId: z.string() }), body: UpdateBankAccountRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type delete_DeleteBankAccountEndpoint = typeof delete_DeleteBankAccountEndpoint;
export const delete_DeleteBankAccountEndpoint = {
  method: z.literal("DELETE"),
  path: z.literal("/bankaccount/{bankAccountId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ bankAccountId: z.string() }) },
  responses: { 204: z.unknown(), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type put_UpdateDefaultBankAccountEndpoint = typeof put_UpdateDefaultBankAccountEndpoint;
export const put_UpdateDefaultBankAccountEndpoint = {
  method: z.literal("PUT"),
  path: z.literal("/bankaccount/default/{bankAccountId}"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { path: z.object({ bankAccountId: z.string() }) },
  responses: { 200: z.string(), 401: z.unknown(), 403: z.unknown() },
};

export type get_GetAllBankAccountsEndpoint = typeof get_GetAllBankAccountsEndpoint;
export const get_GetAllBankAccountsEndpoint = {
  method: z.literal("GET"),
  path: z.literal("/bankaccounts"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: z.array(BankAccountDto), 401: z.unknown(), 403: z.unknown(), 404: z.unknown() },
};

export type post_AddBankAccountEndpoint = typeof post_AddBankAccountEndpoint;
export const post_AddBankAccountEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/bankaccount"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: AddBankAccountRequest },
  responses: { 200: z.string(), 400: ErrorResponse, 401: z.unknown(), 403: z.unknown() },
};

export type post_LoginUserEndpoint = typeof post_LoginUserEndpoint;
export const post_LoginUserEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/auth/login"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: LoginUserRequest },
  responses: { 204: z.unknown(), 400: ErrorResponse, 401: z.unknown() },
};

export type post_LogoutUserEndpoint = typeof post_LogoutUserEndpoint;
export const post_LogoutUserEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/auth/logout"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 200: NoContent },
};

export type post_RefreshAccessTokenEndpoint = typeof post_RefreshAccessTokenEndpoint;
export const post_RefreshAccessTokenEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/auth/refresh"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: z.never(),
  responses: { 204: z.unknown(), 401: z.unknown() },
};

export type post_RegisterUserEndpoint = typeof post_RegisterUserEndpoint;
export const post_RegisterUserEndpoint = {
  method: z.literal("POST"),
  path: z.literal("/auth/register"),
  requestFormat: z.literal("json"),
  responseFormat: z.literal("json"),
  parameters: { body: RegisterUserRequest },
  responses: { 200: z.string(), 400: ErrorResponse },
};

// </Endpoints>

  
     // <EndpointByMethod>
     export const EndpointByMethod = {
     get: {
           "/work-order/{workOrderId}": get_GetWorkOrderEndpoint,
"/work-orders": get_GetAllWorkOrdersEndpoint,
"/user/{userId}": get_GetUserEndpoint,
"/invoice-statuses": get_GetAllInvoiceStatusesEndpoint,
"/project-statuses": get_GetAllProjectStatusesEndpoint,
"/workorder-statuses": get_GetAllWorkOrderStatusesEndpoint,
"/services": get_GetAllServicesEndpoint,
"/rates/directcustomer/{directCustomerId}": get_GetAllRatesByCustomerIdEndpoint,
"/rates": get_GetAllRatesEndpoint,
"/projects/directcustomer/{directCustomerId}": get_GetAllProjectsByDirectCustomerEndpoint,
"/projects": get_GetAllProjectsEndpoint,
"/pricing-units": get_GetAllPricingUnitsEndpoint,
"/legal-status-types": get_GetAllLegalStatusTypesEndpoint,
"/legalstatuses": get_GetAllLegalStatusesEndpoint,
"/languages": get_GetAllLanguagesEndpoint,
"/freelance": get_GetFreelanceEndpoint,
"/freelances": get_GetAllFreelancesEndpoint,
"/domain-types": get_GetAllDomainTypesEndpoint,
"/directcustomer/{directCustomerId}": get_GetDirectCustomerEndpoint,
"/directcustomers": get_GetAllDirectCustomersEndpoint,
"/directcustomerlist": get_GetAllDirectCustomersForAutocompleteEndpoint,
"/currencies": get_GetAllCurrenciesEndpoint,
"/countries": get_GetAllCountriesEndpoint,
"/bankaccounts": get_GetAllBankAccountsEndpoint
         },
post: {
           "/work-order": post_AddWorkOrderEndpoint,
"/rate": post_AddRateEndpoint,
"/project": post_AddProjectEndpoint,
"/legalstatus": post_AddLegalStatusEndpoint,
"/directcustomer": post_AddDirectCustomerEndpoint,
"/bankaccount": post_AddBankAccountEndpoint,
"/auth/login": post_LoginUserEndpoint,
"/auth/logout": post_LogoutUserEndpoint,
"/auth/refresh": post_RefreshAccessTokenEndpoint,
"/auth/register": post_RegisterUserEndpoint
         },
put: {
           "/rate/{rateId}": put_UpdateRateEndpoint,
"/project/{projectId}": put_UpdateProjectEndpoint,
"/project/{projectId}/status": put_UpdateProjectStatusEndpoint,
"/legalstatus/{legalStatusId}": put_UpdateLegalStatusEndpoint,
"/freelance/{freelanceId}/address": put_UpdateFreelanceAddressEndpoint,
"/freelance/{freelanceId}/languages": put_UpdateFreelanceLanguagesEndpoint,
"/freelance/{freelanceId}/personaldata": put_UpdateFreelancePersonalDataEndpoint,
"/freelance/{freelanceId}/services": put_UpdateFreelanceServicesEndpoint,
"/directcustomer/{directCustomerId}": put_UpdateDirectCustomerEndpoint,
"/bankaccount/{bankAccountId}": put_UpdateBankAccountEndpoint,
"/bankaccount/default/{bankAccountId}": put_UpdateDefaultBankAccountEndpoint
         },
delete: {
           "/rate/{rateId}": delete_DeleteRateEndpoint,
"/project/{projectId}": delete_DeleteProjectEndpoint,
"/legalstatus/{legalStatusId}": delete_DeleteLegalStatusEndpoint,
"/freelance/{freelanceId}": delete_DeleteFreelanceEndpoint,
"/directcustomer/{directCustomerId}": delete_DeleteDirectCustomerEndpoint,
"/bankaccount/{bankAccountId}": delete_DeleteBankAccountEndpoint
         }
     }
     export type EndpointByMethod = typeof EndpointByMethod;
     // </EndpointByMethod>
     

    // <EndpointByMethod.Shorthands>
    export type GetEndpoints = EndpointByMethod["get"]
export type PostEndpoints = EndpointByMethod["post"]
export type PutEndpoints = EndpointByMethod["put"]
export type DeleteEndpoints = EndpointByMethod["delete"]
    // </EndpointByMethod.Shorthands>
    
  
// <ApiClientTypes>
export type EndpointParameters = {
  body?: unknown;
  query?: unknown;
  header?: unknown;
  path?: unknown;
  cookie?: unknown;
};

export type MutationMethod = "post" | "put" | "patch" | "delete";
export type Method = "get" | "head" | "options" | "trace" | MutationMethod;

export type RequestFormat = "json" | "form-data" | "form-url" | "binary" | "text";
export type ResponseFormat = "json" | "sse";
export type SecurityRequirements = readonly (readonly string[])[];


    // <EndpointRequestFormats>
    /** Non-json request body encodings; missing entries default to `"json"`. */
    export const endpointRequestFormats = {
    
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: RequestFormat }> }>;
    // </EndpointRequestFormats>
    

    // <EndpointParameterStyles>
    export type ParameterSerialization = { style: string; explode: boolean; allowReserved: boolean };
    export type EndpointParameterStyles = Partial<Record<"query" | "path" | "header" | "cookie", Record<string, ParameterSerialization>>>;
    /** OpenAPI parameter styles used by the built-in encoders. */
    export const endpointParameterStyles = {"get":{"/work-order/{workOrderId}":{"path":{"workOrderId":{"style":"simple","explode":false,"allowReserved":false}}},"/user/{userId}":{"path":{"userId":{"style":"simple","explode":false,"allowReserved":false}}},"/rates/directcustomer/{directCustomerId}":{"path":{"directCustomerId":{"style":"simple","explode":false,"allowReserved":false}}},"/projects/directcustomer/{directCustomerId}":{"path":{"directCustomerId":{"style":"simple","explode":false,"allowReserved":false}}},"/directcustomer/{directCustomerId}":{"path":{"directCustomerId":{"style":"simple","explode":false,"allowReserved":false}}},"/directcustomerlist":{"query":{"userInput":{"style":"form","explode":true,"allowReserved":false}}}},"put":{"/rate/{rateId}":{"path":{"rateId":{"style":"simple","explode":false,"allowReserved":false}}},"/project/{projectId}":{"path":{"projectId":{"style":"simple","explode":false,"allowReserved":false}}},"/project/{projectId}/status":{"path":{"projectId":{"style":"simple","explode":false,"allowReserved":false}}},"/legalstatus/{legalStatusId}":{"path":{"legalStatusId":{"style":"simple","explode":false,"allowReserved":false}}},"/freelance/{freelanceId}/address":{"path":{"freelanceId":{"style":"simple","explode":false,"allowReserved":false}}},"/freelance/{freelanceId}/languages":{"path":{"freelanceId":{"style":"simple","explode":false,"allowReserved":false}}},"/freelance/{freelanceId}/personaldata":{"path":{"freelanceId":{"style":"simple","explode":false,"allowReserved":false}}},"/freelance/{freelanceId}/services":{"path":{"freelanceId":{"style":"simple","explode":false,"allowReserved":false}}},"/directcustomer/{directCustomerId}":{"path":{"directCustomerId":{"style":"simple","explode":false,"allowReserved":false}}},"/bankaccount/{bankAccountId}":{"path":{"bankAccountId":{"style":"simple","explode":false,"allowReserved":false}}},"/bankaccount/default/{bankAccountId}":{"path":{"bankAccountId":{"style":"simple","explode":false,"allowReserved":false}}}},"delete":{"/rate/{rateId}":{"path":{"rateId":{"style":"simple","explode":false,"allowReserved":false}}},"/project/{projectId}":{"path":{"projectId":{"style":"simple","explode":false,"allowReserved":false}}},"/legalstatus/{legalStatusId}":{"path":{"legalStatusId":{"style":"simple","explode":false,"allowReserved":false}}},"/freelance/{freelanceId}":{"path":{"freelanceId":{"style":"simple","explode":false,"allowReserved":false}}},"/directcustomer/{directCustomerId}":{"path":{"directCustomerId":{"style":"simple","explode":false,"allowReserved":false}}},"/bankaccount/{bankAccountId}":{"path":{"bankAccountId":{"style":"simple","explode":false,"allowReserved":false}}}}} as Partial<Record<string, Partial<Record<string, EndpointParameterStyles>>>>;
    // </EndpointParameterStyles>
    

    // <EndpointResponseFormats>
    /** Non-json response body modes; missing entries default to `"json"`. SSE skips JSON parse + output validation. */
    export const endpointResponseFormats = {
    
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: ResponseFormat }> }>;
    // </EndpointResponseFormats>
    

    // <EndpointSecurityRequirements>
    /** OpenAPI security requirements applied when an endpoint has no explicit entry. */
    export const defaultSecurityRequirements = [["JWTBearerAuth"]] as SecurityRequirements;
    /** Endpoint-specific security requirements that differ from the default. */
    export const endpointSecurityRequirements = {
    post: { "/auth/login": [],
"/auth/logout": [],
"/auth/refresh": [],
"/auth/register": [] }
    } as Partial<{ [M in keyof EndpointByMethod]: Partial<{ [P in keyof EndpointByMethod[M]]: SecurityRequirements }> }>;
    // </EndpointSecurityRequirements>
    

export type DefaultEndpoint = {
  parameters?: EndpointParameters | undefined;
  responses?: Record<string, unknown>;
  responseHeaders?: Record<string, unknown>;
};

export type Endpoint<TConfig extends DefaultEndpoint = DefaultEndpoint> = {
  operationId: string;
  method: Method;
  path: string;
  requestFormat: RequestFormat;
  responseFormat: ResponseFormat;
  parameters?: TConfig["parameters"];
  meta: {
    alias: string;
    hasParameters: boolean;
    areParametersRequired: boolean;
  };
  responses?: TConfig["responses"];
  responseHeaders?: TConfig["responseHeaders"]
};

/**
 * Minimal response surface used by ApiClient — avoids depending on the DOM `Response`
 * global (helpful for Node without DOM lib). Structural typing accepts fetch Response.
 */
export interface FetcherResponse {
  ok: boolean;
  status: number;
  statusText: string;
  headers: {
    get(name: string): string | null;
    getSetCookie?: () => string[];
  };
  /** Present on fetch Response; used for SSE / streaming bodies. */
  body?: ReadableStream<Uint8Array> | null;
  json(): Promise<unknown>;
  text(): Promise<string>;
  arrayBuffer(): Promise<ArrayBuffer>;
  clone(): FetcherResponse;
}

export interface Fetcher {
    decodePathParams?: (path: string, pathParams: unknown, styles?: Record<string, ParameterSerialization>) => string
  encodeSearchParams?: (searchParams: unknown, styles?: Record<string, ParameterSerialization>) => URLSearchParams | undefined
  /** Merge cookie params into request headers (default: Cookie header). */
  encodeCookies?: (cookies: unknown, headers: Headers) => void
    //
    fetch: (input: {
      method: Method;
      url: URL;
      urlSearchParams?: URLSearchParams | undefined;
      parameters?: EndpointParameters | undefined;
      path: string;
      /** How to encode `parameters.body` (from OpenAPI requestBody content type). */
      requestFormat: RequestFormat;
      /** OpenAPI parameter serialization metadata for the current endpoint. */
      parameterStyles?: EndpointParameterStyles;
      /** OpenAPI security requirements for this operation. Empty means no credentials are required. */
      security?: SecurityRequirements;
      overrides?: RequestInit;
      throwOnStatusError?: boolean
    }) => Promise<FetcherResponse>;
    parseResponseData?: (response: FetcherResponse) => Promise<unknown>
}

export const successStatusCodes = [200,201,202,203,204,205,206,207,208,226,300,301,302,303,304,305,306,307,308] as const;
export type SuccessStatusCode = typeof successStatusCodes[number];

export const errorStatusCodes = [400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,421,422,423,424,425,426,428,429,431,451,500,501,502,503,504,505,506,507,508,510,511] as const;
export type ErrorStatusCode = typeof errorStatusCodes[number];

// Taken from https://github.com/unjs/fetchdts/blob/ec4eaeab5d287116171fc1efd61f4a1ad34e4609/src/fetch.ts#L3
export interface TypedHeaders<TypedHeaderValues = unknown> extends Omit<Headers, 'append' | 'delete' | 'get' | 'getSetCookie' | 'has' | 'set' | 'forEach'> {
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/append) */
  append: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name, value: Lowercase<Name> extends keyof TypedHeaderValues ? TypedHeaderValues[Lowercase<Name>] : string) => void
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/delete) */
  delete: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name) => void
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/get) */
  get: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name) => (Lowercase<Name> extends keyof TypedHeaderValues ? TypedHeaderValues[Lowercase<Name>] : string) | null
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/getSetCookie) */
  getSetCookie: () => string[]
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/has) */
  has: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name) => boolean
  /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Headers/set) */
  set: <Name extends Extract<keyof TypedHeaderValues, string> | string & {}> (name: Name, value: Lowercase<Name> extends keyof TypedHeaderValues ? TypedHeaderValues[Lowercase<Name>] : string) => void
  forEach: (callbackfn: (value: TypedHeaderValues[keyof TypedHeaderValues] | string & {}, key: Extract<keyof TypedHeaderValues, string> | string & {}, parent: TypedHeaders<TypedHeaderValues>) => void, thisArg?: unknown) => void
}

/** @see https://developer.mozilla.org/en-US/docs/Web/API/Response */
export interface TypedSuccessResponse<TSuccess, TStatusCode, THeaders> extends Omit<FetcherResponse, "ok" | "status" | "json" | "headers"> {
  ok: true;
  status: TStatusCode;
  headers: never extends THeaders ? FetcherResponse["headers"] : TypedHeaders<THeaders>;
  data: TSuccess;
  /** [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Response/json) */
  json: () => Promise<TSuccess>;
}

/** @see https://developer.mozilla.org/en-US/docs/Web/API/Response */
export interface TypedErrorResponse<TData, TStatusCode, THeaders> extends Omit<FetcherResponse, "ok" | "status" | "json" | "headers"> {
  ok: false;
  status: TStatusCode;
  headers: never extends THeaders ? FetcherResponse["headers"] : TypedHeaders<THeaders>;
  data: TData;
  /** [MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Response/json) */
  json: () => Promise<TData>;
}

type StatusCodeFromKey<TKey> = TKey extends `${infer TStatusCode extends number}`
  ? TStatusCode
  : TKey extends number
    ? TKey
    : never;

export type TypedApiResponse<TAllResponses = {}, THeaders = {}> = {
  [K in keyof TAllResponses]: StatusCodeFromKey<K> extends infer TStatusCode extends number
    ? TStatusCode extends SuccessStatusCode
      ? TypedSuccessResponse<TAllResponses[K], TStatusCode, K extends keyof THeaders ? THeaders[K] : never>
      : TypedErrorResponse<TAllResponses[K], TStatusCode, K extends keyof THeaders ? THeaders[K] : never>
    : never;
}[keyof TAllResponses];

type OptionalUndefinedKeys<T> = {
  [K in keyof T as undefined extends T[K] ? never : K]: T[K];
} & {
  [K in keyof T as undefined extends T[K] ? K : never]?: Exclude<T[K], undefined>;
};
export type InferSchemaValue<T> = T extends z.ZodType ? z.infer<T> : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: InferSchemaValue<T[K]> } : T;
type InferSchemaInputRaw<T> = T extends z.ZodType ? z.input<T> : T extends (...args: never[]) => unknown ? T : T extends object ? { [K in keyof T]: InferSchemaInputRaw<T[K]> } : T;
type InferSchemaInput<T> = OptionalUndefinedKeys<InferSchemaInputRaw<T>>;

export type SafeApiResponse<TEndpoint> = TEndpoint extends { responses: infer TResponses }
  ? TResponses extends Record<string | number, unknown>
    ? TypedApiResponse<InferSchemaValue<TResponses>, TEndpoint extends { responseHeaders: infer THeaders } ? InferSchemaValue<THeaders> : never>
    : never
  : never

export type InferResponseByStatus<TEndpoint, TStatusCode> = Extract<SafeApiResponse<TEndpoint>, { status: TStatusCode }>

/**
 * Success-body payload — InferSchemaValue only on success statuses.
 * Filter with extends {} like the old Extract { data: {} } so unknown bodies (e.g. 304) drop out.
 */
export type InferSuccessData<TEndpoint> = TEndpoint extends { responses: infer TResponses }
  ? {
      [K in keyof TResponses]: StatusCodeFromKey<K> extends infer TStatusCode extends number
        ? TStatusCode extends SuccessStatusCode
          ? Extract<InferSchemaValue<TResponses[K]>, {}>
          : never
        : never;
    }[keyof TResponses]
  : never;

type RequiredKeys<T> = {
  [P in keyof T]-?: undefined extends T[P] ? never : P;
}[keyof T];

type MaybeOptionalArg<T> = RequiredKeys<T> extends never ? [config?: T] : [config: T];
type NotNever<T> = [T] extends [never] ? false : true;

export type ApiQueryOptions = {
  /** Override whether a generated TanStack Query consumes TanStack Query's AbortSignal. */
  consumeQuerySignal?: boolean;
};

/** Call options merged onto inferred endpoint parameters. */
type ApiRequestOptions = {
  overrides?: RequestInit;
  queryOptions?: ApiQueryOptions;
  withResponse?: boolean;
  throwOnStatusError?: boolean;
  validate?: ValidateSide;
};

/** Parameter bag for an endpoint + request options. */
export type ApiCallParams<TEndpoint> = TEndpoint extends { parameters: infer UParams }
  ? NotNever<InferSchemaInput<UParams>> extends true
    ? InferSchemaInput<UParams> & ApiRequestOptions
    : ApiRequestOptions
  : ApiRequestOptions;

/** Resolve response type from withResponse flag on the call config. */
export type ApiCallResult<TEndpoint, TParams> = TParams extends { withResponse: true }
  ? SafeApiResponse<TEndpoint>
  : InferSuccessData<TEndpoint>;

export type ValidateSide = "none" | "input" | "output" | "both";
export type OnValidate = (ctx: {
  side: "input" | "output";
  method: string;
  path: string;
  schema: unknown;
  value: unknown;
}) => unknown | Promise<unknown>;

// </ApiClientTypes>

// <TypedStatusError>
export class TypedStatusError<TData = unknown> extends Error {
  response: TypedErrorResponse<TData, ErrorStatusCode, unknown>;
  status: number;
  constructor(response: TypedErrorResponse<TData, ErrorStatusCode, unknown>) {
    super(`HTTP ${response.status}: ${response.statusText}`);
    this.name = 'TypedStatusError';
    this.response = response;
    this.status = response.status;
  }
}
// </TypedStatusError>


// <ValidateHelpers>
const defaultParse = (schema: unknown, value: unknown): unknown => {
  return (schema as { parse: (v: unknown) => unknown }).parse(value);
};

const runValidate = async (ctx: {
  side: "input" | "output";
  method: string;
  path: string;
  schema: unknown;
  value: unknown;
  onValidate?: OnValidate;
}): Promise<unknown> => {
  if (ctx.onValidate) return ctx.onValidate(ctx);
  return defaultParse(ctx.schema, ctx.value);
};
// </ValidateHelpers>



// <ApiClient>
const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
};

export class ApiClient {
  baseUrl: string = "";
  successStatusCodes = successStatusCodes;
  errorStatusCodes = errorStatusCodes;
  validate: ValidateSide = "output";
  onValidate?: OnValidate;

  fetcher: Fetcher;

  constructor(
    fetcher: Fetcher,
    options?: { validate?: ValidateSide; onValidate?: OnValidate },
  ) {
    this.fetcher = fetcher;
    if (options?.validate !== undefined) this.validate = options.validate;
    if (options?.onValidate) this.onValidate = options.onValidate;
  }

  setBaseUrl(baseUrl: string) {
    this.baseUrl = baseUrl;
    return this;
  }

  setValidate(validate: ValidateSide) {
    this.validate = validate;
    return this;
  }

  setOnValidate(onValidate: OnValidate | undefined) {
    if (onValidate === undefined) {
      delete this.onValidate;
    } else {
      this.onValidate = onValidate;
    }
    return this;
  }

  /**
   * Replace path parameters in URL
   * Supports both OpenAPI format {param} and Express format :param
   */
  defaultDecodePathParams = (url: string, params: unknown, styles?: Record<string, ParameterSerialization>): string => {
    const record = (params ?? {}) as Record<string, unknown>;
    const encode = (value: unknown) => encodeURIComponent(String(value));
    const serialize = (key: string, value: unknown): string => {
      const parameterStyle = styles?.[key];
      const style = parameterStyle?.style ?? "simple";
      const explode = parameterStyle?.explode ?? false;
      if (style === "label") {
        if (Array.isArray(value)) return "." + value.filter((item) => item != null).map(encode).join(explode ? "." : ",");
        if (isPlainObject(value)) {
          const entries = Object.entries(value as Record<string, unknown>).filter(([, item]) => item != null);
          return "." + (explode ? entries.map(([name, item]) => encode(name) + "=" + encode(item)).join(".") : entries.flatMap(([name, item]) => [encode(name), encode(item)]).join(","));
        }
        return "." + encode(value);
      }
      if (style === "matrix") {
        if (Array.isArray(value)) return explode ? value.filter((item) => item != null).map((item) => ";" + key + "=" + encode(item)).join("") : ";" + key + "=" + value.filter((item) => item != null).map(encode).join(",");
        if (isPlainObject(value)) {
          const entries = Object.entries(value as Record<string, unknown>).filter(([, item]) => item != null);
          return explode ? entries.map(([name, item]) => ";" + encode(name) + "=" + encode(item)).join("") : ";" + key + "=" + entries.flatMap(([name, item]) => [encode(name), encode(item)]).join(",");
        }
        return ";" + key + "=" + encode(value);
      }
      if (Array.isArray(value)) return value.filter((item) => item != null).map(encode).join(",");
      if (isPlainObject(value)) {
        return Object.entries(value as Record<string, unknown>)
          .filter(([, item]) => item != null)
          .map(([name, item]) => explode ? encode(name) + "=" + encode(item) : [encode(name), encode(item)])
          .flat()
          .join(",");
      }
      return encode(value);
    };
    return url
      .replace(/{([^}]+)}/g, (_, key: string) =>
        record[key] != null ? serialize(key, record[key]) : `{${key}}`,
      )
      .replace(/:([a-zA-Z0-9_]+)/g, (_, key: string) =>
        record[key] != null ? serialize(key, record[key]) : `:${key}`,
      );
  }

  /** Uses URLSearchParams, skips null/undefined values */
  defaultEncodeSearchParams = (queryParams: unknown, styles?: Record<string, ParameterSerialization>): URLSearchParams | undefined => {
    if (!queryParams || typeof queryParams !== "object") return;

    const searchParams = new URLSearchParams();
    const rawEntries: Array<{ key: string; value: string; allowReserved: boolean }> = [];
    const append = (key: string, value: unknown, allowReserved = false) => {
      const stringValue = String(value);
      searchParams.append(key, stringValue);
      rawEntries.push({ key, value: stringValue, allowReserved });
    };
    const encodeQueryComponent = (value: string, allowReserved: boolean) => {
      const encoded = encodeURIComponent(value);
      return allowReserved
        ? encoded.replace(/%3A|%2F|%3F|%40|%21|%24|%26|%27|%28|%29|%2A|%2B|%2C|%3B|%3D|%5B|%5D/gi, (part) => decodeURIComponent(part))
        : encoded;
    };
    Object.defineProperty(searchParams, "toString", {
      value: () => rawEntries.map(({ key, value, allowReserved }) => `${encodeQueryComponent(key, false)}=${encodeQueryComponent(value, allowReserved)}`).join("&"),
    });
    Object.entries(queryParams as Record<string, unknown>).forEach(([key, value]) => {
      if (value != null) {
        // Skip null/undefined values
        const parameterStyle = styles?.[key];
        const style = parameterStyle?.style ?? "form";
        const explode = parameterStyle?.explode ?? true;
        const allowReserved = parameterStyle?.allowReserved === true;
        if (Array.isArray(value)) {
          if (style === "spaceDelimited") append(key, value.filter((item) => item != null).map(String).join(" "), allowReserved);
          else if (style === "pipeDelimited") append(key, value.filter((item) => item != null).map(String).join("|"), allowReserved);
          else if (explode) value.forEach((val) => val != null && append(key, val, allowReserved));
          else append(key, value.filter((item) => item != null).map(String).join(","), allowReserved);
        } else if (isPlainObject(value)) {
          const entries = Object.entries(value as Record<string, unknown>).filter(([, nestedValue]) => nestedValue != null);
          if (style === "deepObject") {
            for (const [nestedKey, nestedValue] of entries) {
              if (Array.isArray(nestedValue)) nestedValue.forEach((item) => item != null && append(`${key}[${nestedKey}]`, item, allowReserved));
              else append(`${key}[${nestedKey}]`, nestedValue, allowReserved);
            }
          } else if (explode) {
            for (const [nestedKey, nestedValue] of entries) {
              if (Array.isArray(nestedValue)) nestedValue.forEach((item) => item != null && append(nestedKey, item, allowReserved));
              else append(nestedKey, nestedValue, allowReserved);
            }
          } else {
            append(key, entries.flatMap(([nestedKey, nestedValue]) => [nestedKey, ...(Array.isArray(nestedValue) ? nestedValue : [nestedValue])]).map(String).join(","), allowReserved);
          }
        } else {
          append(key, value, allowReserved);
        }
      }
    });

    return searchParams;
  }

  /** Append cookie params as a Cookie header (or merge into existing). */
  defaultEncodeCookies = (cookies: unknown, headers: Headers): void => {
    if (!cookies || typeof cookies !== "object") return;
    const parts = Object.entries(cookies as Record<string, unknown>)
      .filter(([, value]) => value != null)
      .map(([key, value]) => `${key}=${String(value)}`);
    if (!parts.length) return;
    const existing = headers.get("cookie");
    headers.set("cookie", existing ? `${existing}; ${parts.join("; ")}` : parts.join("; "));
  }

  defaultParseResponseData = async (response: FetcherResponse): Promise<unknown> => {
    const contentType = response.headers.get("content-type") ?? "";
    const normalizedContentType = contentType.toLowerCase();
    if (normalizedContentType.includes("text/event-stream")) {
      return response.body ?? null;
    }
    if (normalizedContentType.startsWith("text/")) {
      return (await response.text())
    }

    if (normalizedContentType.startsWith("application/octet-stream")) {
      return new Blob([await response.arrayBuffer()])
    }

    if (
      normalizedContentType.includes("application/json") ||
      (normalizedContentType.includes("application/") && normalizedContentType.includes("json")) ||
      normalizedContentType === "*/*"
      ) {
      try {
        return await response.json();
      } catch {
        return undefined
      }
    }

    return
  }

  // <ApiClient.get>
    get<Path extends keyof GetEndpoints, TEndpoint extends GetEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    get<Path extends keyof GetEndpoints, TEndpoint extends GetEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    get<Path extends keyof GetEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("get", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.get>
    
// <ApiClient.post>
    post<Path extends keyof PostEndpoints, TEndpoint extends PostEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    post<Path extends keyof PostEndpoints, TEndpoint extends PostEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    post<Path extends keyof PostEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("post", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.post>
    
// <ApiClient.put>
    put<Path extends keyof PutEndpoints, TEndpoint extends PutEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    put<Path extends keyof PutEndpoints, TEndpoint extends PutEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    put<Path extends keyof PutEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("put", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.put>
    
// <ApiClient.delete>
    delete<Path extends keyof DeleteEndpoints, TEndpoint extends DeleteEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    delete<Path extends keyof DeleteEndpoints, TEndpoint extends DeleteEndpoints[Path]>(
      path: Path,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    delete<Path extends keyof DeleteEndpoints>(
      path: Path,
      ...params: [config?: unknown]
    ): Promise<unknown> {
        return this.request("delete", path, params[0] as never) as Promise<unknown>;
    }
    // </ApiClient.delete>
    

    // <ApiClient.request>
    /**
     * Generic request method with full type-safety for any endpoint
     */
    request<
      TMethod extends keyof EndpointByMethod,
      TPath extends keyof EndpointByMethod[TMethod],
      TEndpoint extends EndpointByMethod[TMethod][TPath]
    >(
      method: TMethod,
      path: TPath,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse: true; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<SafeApiResponse<TEndpoint>>;

    request<
      TMethod extends keyof EndpointByMethod,
      TPath extends keyof EndpointByMethod[TMethod],
      TEndpoint extends EndpointByMethod[TMethod][TPath]
    >(
      method: TMethod,
      path: TPath,
      ...params: MaybeOptionalArg<
        (TEndpoint extends { parameters: infer UParams }
          ? NotNever<InferSchemaInput<UParams>> extends true ? InferSchemaInput<UParams> & { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide } : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide }
          : { overrides?: RequestInit; queryOptions?: ApiQueryOptions; withResponse?: false; throwOnStatusError?: boolean; validate?: ValidateSide })
      >
    ): Promise<InferSuccessData<TEndpoint>>;

    request<
      TMethod extends keyof EndpointByMethod,
      TPath extends keyof EndpointByMethod[TMethod],
      TEndpoint extends EndpointByMethod[TMethod][TPath]
    >(
      method: TMethod,
      path: TPath,
      ...params: [config?: unknown]
    ): Promise<unknown> {
      return (async () => {
      const requestParams = params[0] as
        | (EndpointParameters & {
            overrides?: RequestInit;
            queryOptions?: ApiQueryOptions;
            withResponse?: boolean;
            throwOnStatusError?: boolean;
            validate?: ValidateSide;
          })
        | undefined;
      const withResponse = requestParams?.withResponse;
      const throwOnStatusError = requestParams?.throwOnStatusError ?? (withResponse ? false : true);
      let overrides = requestParams?.overrides;
      const validateSide: ValidateSide = requestParams?.validate ?? this.validate;

      const parametersToSend: EndpointParameters = {};
      if (requestParams?.body !== undefined) parametersToSend.body = requestParams.body;
      if (requestParams?.query !== undefined) parametersToSend.query = requestParams.query;
      if (requestParams?.header !== undefined) parametersToSend.header = requestParams.header;
      if (requestParams?.path !== undefined) parametersToSend.path = requestParams.path;
      if (requestParams?.cookie !== undefined) parametersToSend.cookie = requestParams.cookie;

      type RuntimeEndpoint = {
        parameters?: Partial<Record<"body" | "query" | "header" | "path" | "cookie", unknown>>;
        responses?: Record<string, unknown>;
      };
      const endpointSchema = EndpointByMethod[method][path] as RuntimeEndpoint;
      const shouldValidateInput = validateSide === "input" || validateSide === "both";
      if (shouldValidateInput && endpointSchema.parameters) {
        const paramSchema = endpointSchema.parameters;
        for (const key of ["body", "query", "header", "path", "cookie"] as const) {
          const schema = paramSchema[key];
          const value = parametersToSend[key];
          if (schema !== undefined && value !== undefined) {
            parametersToSend[key] = await runValidate({
              side: "input",
              method: String(method),
              path: String(path),
              schema,
              value,
              ...(this.onValidate ? { onValidate: this.onValidate } : {}),
            });
          }
        }
      }

      const resolvedPath = (this.fetcher.decodePathParams ?? this.defaultDecodePathParams)(
        this.baseUrl + (path as string),
        parametersToSend.path ?? {},
        endpointParameterStyles[method]?.[path]?.path,
      );
      const url = new URL(resolvedPath);
      const urlSearchParams = (this.fetcher.encodeSearchParams ?? this.defaultEncodeSearchParams)(
        parametersToSend.query,
        endpointParameterStyles[method]?.[path]?.query,
      );

      if (parametersToSend.cookie) {
        const headers = new Headers((overrides as RequestInit | undefined)?.headers);
        (this.fetcher.encodeCookies ?? this.defaultEncodeCookies)(parametersToSend.cookie, headers);
        overrides = { ...overrides, headers };
      }

      const parameterStyles = endpointParameterStyles[method]?.[path as string];
      const response = await this.fetcher.fetch({
        method: method,
        path: (path as string),
        url,
        ...(urlSearchParams ? { urlSearchParams } : {}),
        ...(Object.keys(parametersToSend).length ? { parameters: parametersToSend } : {}),
        requestFormat: endpointRequestFormats[method]?.[path] ?? "json",
        ...(parameterStyles ? { parameterStyles } : {}),
        security: endpointSecurityRequirements[method]?.[path] ?? defaultSecurityRequirements,
        ...(overrides ? { overrides } : {}),
        throwOnStatusError
      });
          const responseFormat = endpointResponseFormats[method]?.[path] ?? "json";
          let data =
            responseFormat === "sse"
              ? (response.body ?? null)
              : await (this.fetcher.parseResponseData ?? this.defaultParseResponseData)(response);
          const shouldValidateOutput = validateSide === "output" || validateSide === "both";
          if (
            shouldValidateOutput &&
            responseFormat !== "sse" &&
            (response.ok || !(errorStatusCodes as readonly number[]).includes(response.status)) &&
            endpointSchema?.responses
          ) {
            const responseSchema =
              endpointSchema.responses[String(response.status)] ??
              endpointSchema.responses[String(Math.floor(response.status / 100)) + "xx"] ??
              endpointSchema.responses[String(Math.floor(response.status / 100)) + "XX"] ??
              endpointSchema.responses["default"];
            if (responseSchema) {
              data = await runValidate({
                side: "output",
                method: String(method),
                path: String(path),
                schema: responseSchema,
                value: data,
                ...(this.onValidate ? { onValidate: this.onValidate } : {}),
              });
            }
          }
          const typedResponse = Object.assign(response, {
            data: data,
            json: () => Promise.resolve(data)
          }) as SafeApiResponse<TEndpoint>;

          if (throwOnStatusError && (errorStatusCodes as readonly number[]).includes(response.status)) {
            throw new TypedStatusError(typedResponse as TypedErrorResponse<unknown, ErrorStatusCode, unknown>);
          }

          return withResponse ? typedResponse : data;
      })()
    }
    // </ApiClient.request>
}

export function createApiClient(
  fetcher: Fetcher,
  baseUrl?: string,
  options?: { validate?: ValidateSide; onValidate?: OnValidate },
) {
  return new ApiClient(fetcher, options).setBaseUrl(baseUrl ?? "");
}


/**
 Example usage:
 const api = createApiClient((method, url, params) =>
   fetch(url, { method, body: JSON.stringify(params) }).then((res) => res.json()),
 );
 api.get("/users").then((users) => console.log(users));
 api.post("/users", { body: { name: "John" } }).then((user) => console.log(user));
 api.put("/users/:id", { path: { id: 1 }, body: { name: "John" } }).then((user) => console.log(user));

 // With error handling
 const result = await api.get("/users/{id}", { path: { id: "123" }, withResponse: true });
 if (result.ok) {
   // Access data directly
   const user = result.data;
   console.log(user);

   // Or use the json() method for compatibility
   const userFromJson = await result.json();
   console.log(userFromJson);
 } else {
   const error = result.data;
   console.error(`Error ${result.status}:`, error);
 }
*/

// </ApiClient>

  