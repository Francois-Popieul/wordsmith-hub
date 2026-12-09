import { useNavigate } from "react-router";
import Button from "../ui/Button";
import "./Header.css";
import Brand from "./Brand";
import BurgerMenu from "../../homepage/components/BurgerMenu";
import { useApiClient } from "../../hooks/useApiClient";
import { useAuth } from "../../hooks/useAuth/useAuth.ts";
import { useToast } from "../../hooks/useToast/useToast.ts";

function Header() {
    const { isAuthenticated } = useApiClient();
    const logout = useAuth().logout;
    const navigate = useNavigate();
    const { addToast } = useToast();
    async function handleChangeUser() {
        try {
            await logout();
            navigate("/signup");
            addToast("success", "Déconnexion effectuée.", "top_right", 3000);
        } catch {
            addToast("error", "La déconnexion a échoué. Veuillez réessayer.", "top_right", 3000);
        }
    }

    return (
        <header className="homepage_header">
            <Brand variant="dark" width="large" />
            <nav className="navigation_container">
                <div className="button_container">
                    <Button name={!isAuthenticated ? "Se connecter" : "Tableau de bord"} variant="light" width="medium" onClick={() => !isAuthenticated ? navigate("/login") : navigate("/dashboard")} />
                    <Button name={!isAuthenticated ? "Commencer" : "Changer d’utilisateur"} variant="blue" width="medium" onClick={() => !isAuthenticated ? navigate("/signup") : handleChangeUser()} />
                </div>
                <BurgerMenu />
            </nav>
        </header>
    );
}

export default Header;