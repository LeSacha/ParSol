import { Label, TextInput, Select, FileInput, Textarea, Button, Modal } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import { useForm } from "react-hook-form";
import { HiOutlineExclamationCircle } from 'react-icons/hi';

export default function AdsModifyPage() {

    const navigate = useNavigate();

    const [openModal, setOpenModal] = useState(false);


    return (
        <>
            <div className=" flex flex-col ml-2 mr-2">
                <br />
                <h1 className="mb-4 font-bold text-xl">Modifier votre annonce</h1>

                <br />
                <div className="flex max-w-md flex-col gap-4">
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="small" value="Titre de l'annonce" />
                        </div>
                        <TextInput id="small" type="text" sizing="sm" />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Catégorie" />
                        </div>
                        <Select id="categorie" required>
                            <option>Objets trouvés</option>
                            <option>Objets perdus</option>
                            <option>Dons</option>
                            <option>Divers</option>

                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="localisation" value="Localisation" />
                        </div>
                        <Select id="localisation" required>
                            <option>Autour de moi</option>
                            <option>Mon établissement</option>
                            <option>Ma ville</option>
                        </Select>
                    </div>
                    <div>
                        <div>
                            <Label htmlFor="picture" value="Photo" />
                        </div>
                        <FileInput id="picture" helperText="SVG, PNG, JPG or GIF (MAX. 800x400px)." />
                    </div>
                    <div className="">
                        <Label htmlFor="description" value="Description" />
                    </div>
                    <Textarea id="description" placeholder="Détails de votre annonce..." required rows={4} />
                </div>

                <div className="mt-2 flex justify-left mr-2 gap-4">
                    <Button onClick={() => navigate("/ads")} color="failure">Retour</Button>
                    <Button onClick={() => navigate("/ads")}>Modifier</Button>
                    <Button className="w-24" color="failure" onClick={() => setOpenModal(true)}>Supprimer</Button>
                    <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
                        <Modal.Header />
                        <Modal.Body>
                            <div className="text-center">
                                <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                    Voulez vous supprimer votre annonce?
                                </h3>
                                <div className="flex justify-center gap-4">
                                    <Button color="failure" onClick={() => setOpenModal(false)}>
                                        {"oui"}
                                    </Button>
                                    <Button color="gray" onClick={() => setOpenModal(false)}>
                                        Non
                                    </Button>
                                </div>
                            </div>
                        </Modal.Body>
                    </Modal>
                </div>
            </div>

        </>
    );
}

