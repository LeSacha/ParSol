import { Avatar, Dropdown, Navbar } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function Nav() {
    const navigate = useNavigate();

    return (
        <Navbar fluid className="bg-bleuPastel">
            <div className="flex md:order-2 gap-3">
                <Navbar.Toggle className="bg-fauxBlanc" />
                <Dropdown
                    arrowIcon={false}
                    inline
                    label={
                        <Avatar
                            alt="User settings"
                            img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                            rounded
                        />
                    }
                >
                    <Dropdown.Header>
                        <span className="block text-sm">Bonnie Green</span>
                        <span className="block truncate text-sm font-medium">
                            name@flowbite.com
                        </span>
                    </Dropdown.Header>
                    <Dropdown.Item>Profil</Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item>Se déconnecter</Dropdown.Item>
                </Dropdown>
            </div>
            <Navbar.Collapse>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => navigate("/")}
                >
                    Accueil
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => navigate("/carpooling")}
                >
                    Covoiturage
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => navigate("/outings")}
                >
                    Sorties extra-scolaires
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => navigate("/ads")}
                >
                    Annonces
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => navigate("/tutoring")}
                >
                    Soutien scolaire
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => navigate("/authentication")}
                >
                    Authentification
                </Navbar.Link>
            </Navbar.Collapse>
        </Navbar>
    );
}
