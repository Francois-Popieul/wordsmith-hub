import zod from "zod";
import AuthFormContainer from "../../components/ui/AuthFormContainer";
import FormInputGroup from "../../components/ui/FormInputGroup";
import "../../components/ui/AuthFormContainer.css";
import { useState } from "react";
import { loginSchema } from "../zod/authenticationSchemas";
import { createApiClient, schemas } from "../../infrastructure/openApi/client";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { useToast } from "../../hooks/useToast/useToast";
import { useAuth } from "../../hooks/useAuth/useAuth";


function LoginView() {
    const { login, status } = useAuth();
    const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
    const apiClient = createApiClient(import.meta.env.VITE_API_BASE_URL);
    const navigate = useNavigate();
    const { addToast } = useToast();

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const userData: zod.infer<typeof schemas.LoginUserRequest> = {
            email: formData.get("email") as string,
            password: formData.get("password") as string
        };

        const validationResult = loginSchema.safeParse(userData);
        if (!validationResult.success) {
            setFieldErrors(zod.flattenError(validationResult.error).fieldErrors);
            return;
        }

        setFieldErrors({});

        try {
            await apiClient.LoginUserEndpoint({ body: { ...userData } });
            login();
            navigate("/dashboard");
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                addToast("error", "E-mail ou mot de passe incorrect.", "top_right", 3000);
            } else {
                addToast("error", "Une erreur inattendue s’est produite.", "top_right", 3000);
            }
        }
    }
    if (status === "checking") return <p>Vérification de la session…</p>;

    return (
        <main className="authentication">
            <h1 className="visually-hidden">Page de connexion</h1>
            <AuthFormContainer title="Bienvenue" presentation="Connectez-vous pour accéder à votre tableau de bord" button_name="Se connecter" link={{ link_message: "Pas encore de compte ?", link_destination: "/signup", link_text: "S’inscrire" }} onSubmit={handleSubmit}>
                <FormInputGroup label="E-mail" type="email" name="email" placeholder="jean.dupont@exemple.com" error={fieldErrors.email?.[0]} />
                <FormInputGroup label="Mot de passe" type="password" name="password" placeholder="************" error={fieldErrors.password?.[0]} />
                <div className="forgotten_password_container"><Link to="/forgot-password"><p>Mot de passe oublié&nbsp;?</p></Link></div>
            </AuthFormContainer>
        </main>
    );
}

export default LoginView;
