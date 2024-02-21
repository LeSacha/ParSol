import { Button, Datepicker, FileInput, Label, Modal, Select, TextInput, Textarea } from "flowbite-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { HiPlus } from "react-icons/hi";
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useNavigate } from "react-router-dom";


interface FormData {
    title: string;
    comment: string;
    city: string;
    school: string;
    date: any;
    startTime: string;
    endTime: string;
    price:string;
    picture: any;
  }


export default function OutingsAdd() {
    
    const [openModal, setOpenModal] = useState(false);
    const navigate = useNavigate();


    const { register, handleSubmit } = useForm<FormData>();

    const onSubmit = handleSubmit((data) => console.log(data))

    function clickBack() {
        navigate(`/outings`);
    }
   /* function clickAdd() {
        navigate(`/outings/myoutings`);
    }*/

    return (
        <>
            <h1 className="text-4xl font-bold text-center mt-1">Ajouter une sortie</h1>
            <br />
            <form onSubmit={onSubmit}>
                <div className="flex max-w-md flex-col gap-4 m-auto ">

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="title" value="Titre de la sortie" />
                        </div>
                        <TextInput id="title" type="text" sizing="md" {...register("title")} />
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="comment" value="Description de la sortie" />
                        </div>
                        <Textarea id="comment" required rows={4}  {...register("comment")}/>
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="city" value="Lieu de l'événement" />
                        </div>
                        <TextInput id="city" type="text" sizing="md" {...register("city")}/>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="school" value="Niveau scolaire recommandé" />
                        </div>
                        <Select id="school" required {...register("school")}>
                            <option>Primaire</option>
                            <option>Collège</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="date" value="Date" />
                        </div>
                        <Datepicker {...register("date")}
                           />
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Heures de début et de fin" />
                        </div>
                        <TextInput id="startTime" type="time" sizing="md" placeholder="Commence a 14h00...." {...register("startTime")}/>
                        <br />
                        <TextInput id="endTime" type="time" sizing="md" placeholder="Fini a 17h00...." {...register("endTime")}/>
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Prix" />
                        </div>
                        <TextInput id="price" type="text" sizing="md" {...register("price")}/>
                    </div>

                    <div id="fileUpload" className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="picture" value="Ajouter une image" />
                        </div>
                        <FileInput id="picture" helperText="La photo est falcutative" {...register("picture")}/>
                    </div>
                    <Button type="submit"> <HiPlus /> Ajouter</Button>

                    <Button onClick={() => setOpenModal(true)} color="failure">Annuler</Button>
                    <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
                        <Modal.Header />
                        <Modal.Body>
                            <div className="text-center">
                                <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                    Êtes-vous sûr de vouloir abandonner le formulaire?
                                </h3>
                                <div className="flex justify-center gap-4">
                                    <Button color="failure" onClick={() => clickBack()}>
                                        {"Oui, je suis sûr."}
                                    </Button>
                                    <Button color="gray" onClick={() => setOpenModal(false)}>
                                        Non, revenir.
                                    </Button>
                                </div>
                            </div>
                        </Modal.Body>
                    </Modal>
                </div>
            </form>
        </>
    )
}

