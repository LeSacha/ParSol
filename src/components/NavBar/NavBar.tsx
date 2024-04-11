import { useState } from "react";
import { Avatar, Dropdown, Navbar } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { HiOutlineBell, HiEnvelope } from "react-icons/hi2";

export default function Nav() {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <Navbar fluid className="bg-bleuPastel">
            <div className="flex items-center md:order-2 gap-3">
                <Navbar.Toggle
                    className="bg-fauxBlanc"
                    onClick={toggleMenu}
                ></Navbar.Toggle>
                <HiOutlineBell className="cursor-pointer text-3xl text-white" />
                <HiEnvelope
                    className="cursor-pointer text-3xl text-white"
                    onClick={() => {
                        navigate("/mailbox");
                        closeMenu();
                    }}
                />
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
            <Navbar.Collapse className={isMenuOpen ? "block" : "hidden"}>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => {
                        navigate("/");
                        closeMenu();
                    }}
                >
                    Accueil
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => {
                        navigate("/carpooling");
                        closeMenu();
                    }}
                >
                    Covoiturage
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => {
                        navigate("/outings");
                        closeMenu();
                    }}
                >
                    Sorties extra-scolaires
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => {
                        navigate("/ads");
                        closeMenu();
                    }}
                >
                    Annonces
                </Navbar.Link>
                <Navbar.Link
                    className="cursor-pointer p-8 text-fauxBlanc hover:text-bleuPastel md:hover:text-bleuFonce"
                    onClick={() => {
                        navigate("/tutoring");
                        closeMenu();
                    }}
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
