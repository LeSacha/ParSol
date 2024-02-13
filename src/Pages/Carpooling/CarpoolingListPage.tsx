import { Navbar } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function CarpoolingListPage() {
    const navigate = useNavigate();

    return (
        <Navbar fluid rounded>
            <Navbar.Toggle />
            <Navbar.Collapse>
                <Navbar.Link href="#" active>
                    Home
                </Navbar.Link>
                <Navbar.Link className="cursor-pointer p-12" onClick={() => navigate("/")}>About</Navbar.Link>
                <Navbar.Link className="cursor-pointer p-12">Services</Navbar.Link>
                <Navbar.Link className="cursor-pointer p-12">Pricing</Navbar.Link>
                <Navbar.Link className="cursor-pointer p-12">Contact</Navbar.Link>
            </Navbar.Collapse>
        </Navbar>
    );
}
