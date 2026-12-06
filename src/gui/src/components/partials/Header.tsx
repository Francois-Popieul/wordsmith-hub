import { useNavigate } from "react-router";
import Button from "../ui/Button";
import "./Header.css";
import Brand from "./Brand";
import BurgerMenu from "../../homepage/components/BurgerMenu";
import { useApiClient } from "../../hooks/useApiClient";

function Header() {
    const { isAuthenticated } = useApiClient();
    const navigate = useNavigate();

    return (
        <header className="homepage_header">
            <Brand variant="dark" width="large" />
            <nav className="navigation_container">
                <div className="button_container">
                    <Button name="Se connecter" variant="light" width="medium" onClick={() => !isAuthenticated ? navigate("/login") : navigate("/dashboard")} />
                    <Button name="Commencer" variant="blue" width="medium" onClick={() => navigate("/signup")} />
                </div>
                <BurgerMenu />
            </nav>
        </header>
    );
}

export default Header;