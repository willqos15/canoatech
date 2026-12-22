
import { Link, useLocation } from "react-router-dom";
import IcoLogo from "../components/icons/icologo";

export default function Navbar() {
    const location = useLocation();

    const isHome = location.pathname === "/";

    const menuItems = [
        { label: "Inicio", id: "inicio" },
        { label: "Serviços", id: "servicos" },
        { label: "Soluções", id: "solucoes" },
        { label: "Contato", id: "contato" },
    ];

    const handleNavigation = (id) => {
        if (isHome) {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth"
            });
        }
    };

    return (
        <header className="sticky top-0 flex items-center w-full h-12 sm:px-10 bg-[#367DED] z-50">

            <nav
                aria-label="Navegação principal"
                className="flex w-full sm:justify-between justify-center items-center font-light text-white text-xl"
            >

                <Link to="/#inicio" aria-label="Ir para o início">
                    <IcoLogo className="h-8 w-8 sm:flex hidden" />
                </Link>

                <ul className="flex gap-5">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <Link
                                className="navlink"
                                to={`/#${item.id}`}
                                onClick={() => handleNavigation(item.id)}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>

            </nav>
        </header>
    );
}
