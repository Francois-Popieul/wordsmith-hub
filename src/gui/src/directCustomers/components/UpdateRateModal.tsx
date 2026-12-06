import "./AddRateModal.css";
import { useState } from "react";
import FormModal from "../../components/ui/FormModal";
import { useToast } from "../../hooks/useToast/useToast";
import axios from "axios";
import * as zod from "zod";
import { rateSchema } from "../../types/Rate";
import FormSelectGroup from "../../components/ui/FormSelectGroup";
import { useApiClient } from "../../hooks/useApiClient";
import type { schemas } from "../../infrastructure/openApi/client";
import FormNumberInputGroup from "../../components/ui/FormNumberInputGroup";
import { useStaticTables } from "../../hooks/useStaticTables/useStaticTables";

interface UpdateRateModalProps {
    rate: zod.infer<typeof schemas.RateDto>;
    directCustomerId: string;
    directCustomerCurrencySign: string;
    freelanceProfile: zod.infer<typeof schemas.ProfileDto> | null;
    isVisible: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

function UpdateRateModal({ rate, directCustomerId, directCustomerCurrencySign, freelanceProfile, isVisible, onClose, onSuccess }: UpdateRateModalProps) {
    const { isAuthenticated, apiClient } = useApiClient();
    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
    const { addToast } = useToast();
    const [selectedServiceId, setSelectedServiceId] = useState<string>(rate.serviceId.toString());
    const [selectedSourceLanguageId, setSelectedSourceLanguageId] = useState<string>(rate.sourceLanguageId.toString());
    const [selectedTargetLanguageId, setSelectedTargetLanguageId] = useState<string>(rate.targetLanguageId.toString());
    const [unitPrice, setUnitPrice] = useState<number | null>(rate.unitPrice);
    const [selectedUnit, setSelectedUnit] = useState<string>(rate.unit);
    const pricingUnits = useStaticTables().pricingUnits;

    function resetForm() {
        setFieldErrors({});
        setSelectedServiceId("");
        setSelectedSourceLanguageId("");
        setSelectedTargetLanguageId("");
        setUnitPrice(null);
        setSelectedUnit("");
    }

    function handleClose() {
        resetForm();
        onClose();
    }

    async function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
        if (!isAuthenticated) return;
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const rateData: zod.infer<typeof schemas.UpdateRateRequest> = {
            unitPrice: unitPrice !== null ? unitPrice : 0,
            unit: formData.get("unit") as string,
            sourceLanguageId: formData.get("sourceLanguageId") ? parseInt(formData.get("sourceLanguageId") as string) : 0,
            targetLanguageId: formData.get("targetLanguageId") ? parseInt(formData.get("targetLanguageId") as string) : 0,
            serviceId: formData.get("serviceId") ? parseInt(formData.get("serviceId") as string) : 0,
            directCustomerId: directCustomerId
        };

        const validationResult = rateSchema.safeParse(rateData);
        if (!validationResult.success) {
            setFieldErrors(zod.flattenError(validationResult.error).fieldErrors);
            return;
        }

        setFieldErrors({});

        try {
            await apiClient.UpdateRateEndpoint({
                pathParams: { rateId: rate.id },
                body: rateData
            });
            handleClose();
            onSuccess?.();
            addToast("success", "Tarif mis à jour !", "top_right", 3000);
        } catch (error) {
            if (axios.isAxiosError(error) && error.response) {
                const data = error.response.data;
                const message = typeof data === "string" ? data : (data?.message ?? JSON.stringify(data));
                addToast("error", `Erreur de l’API : ${message}`, "top_right", 3000);
            } else {
                addToast("error", "Une erreur inattendue s’est produite lors de la mise à jour du tarif.", "top_right", 3000);
            }
        }
    }

    return (
        <>
            {isVisible && (
                <FormModal title="Mettre à jour le tarif" presentation="Mettre à jour le tarif pour ce client" validateButtonText="Mettre à jour le tarif" onCancel={handleClose} onSubmit={handleSubmit}>
                    <FormSelectGroup name="serviceId" label="Nom du service" selected={selectedServiceId} options={freelanceProfile?.services.map(service => ({ value: service.id.toString(), name: service.name })) || []} placeholder="Sélectionnez le service" required onChange={(value) => setSelectedServiceId(value)} />
                    <div className="multiple_field_container">
                        <FormSelectGroup name="sourceLanguageId" label="Langue source" selected={selectedSourceLanguageId} options={freelanceProfile?.sourceLanguages.map(language => ({ value: language.id.toString(), name: language.name })) || []} placeholder="Sélectionnez la langue source" required onChange={(value) => setSelectedSourceLanguageId(value)} />
                        <FormSelectGroup name="targetLanguageId" label="Langue cible" selected={selectedTargetLanguageId} options={freelanceProfile?.targetLanguages.map(language => ({ value: language.id.toString(), name: language.name })) || []} placeholder="Sélectionnez la langue cible" required onChange={(value) => setSelectedTargetLanguageId(value)} />
                    </div>
                    <div className="multiple_field_container">
                        <FormNumberInputGroup name="unitPrice" label={`Tarif (${directCustomerCurrencySign})`} value={unitPrice !== null ? unitPrice.toString() : ""} onChange={(value) => setUnitPrice(value ? parseFloat(value) : null)} placeholder="0,0000" required error={fieldErrors.unitPrice ? fieldErrors.unitPrice[0] : undefined} />
                        <FormSelectGroup name="unit" label="Unité" selected={selectedUnit} options={pricingUnits.map(unit => ({ value: unit.code, name: unit.name }))} placeholder="Sélectionnez l’unité" required onChange={(value) => setSelectedUnit(value)} />
                    </div>
                </FormModal>
            )}
        </>
    );
}

export default UpdateRateModal;