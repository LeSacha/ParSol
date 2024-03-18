import { Button, FileInput, Label, Modal, Select, TextInput, Textarea } from "flowbite-react";
import { useState } from "react";
import { useForm, useFormState } from "react-hook-form";
import { HiPlus } from "react-icons/hi";
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";


export default function OutingsAdd() {

    const schema = Yup.object().shape({
        title: Yup.string().required("Un titre est nécessaire."),
        comment: Yup.string().min(8, "Le commentaire doit avoir au moins 8 caractères.").required(),
        city: Yup.string().required("Une ville est nécessaire."),
        school: Yup.string().required("Une école est nécessaire."),
        date: Yup.string().required("Veuillez entrer une date."),
        startTime: Yup.string().required("Veuillez entrer une heure de début."),
        endTime: Yup.string().required("Veuillez entrer une heure de fin."),
        price: Yup.string().required("Entrez un prix."),
        picture: Yup.string()
    })

    const [openModal, setOpenModal] = useState(false);
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver:yupResolver(schema)
    });

 

    const onSubmit = ((value: any) => {
        console.log(value);
        navigate(`/outings/myOutings`);
      });
      

    function clickBack() {
        navigate(`/outings`);
    }

    return (
        <>
            <h1 className="text-4xl font-bold text-center mt-1">Ajouter une sortie</h1>
            <br />
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex max-w-md flex-col gap-4 m-auto ">

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="title" value="Titre de la sortie" />
                            {errors.title &&<p className="text-red-500">{errors.title.message}</p>}
                        </div>
                        <TextInput id="title" type="text" sizing="md" {...register("title")} />
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="comment" value="Description de la sortie" />
                            {errors.comment && <p className="text-red-500">{errors.comment.message}</p>}
                        </div>
                        <Textarea id="comment"  rows={4}  {...register("comment")} />
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="city" value="Lieu de l'événement" />
                            {errors.city && <p className="text-red-500">{errors.city.message}</p>}
                        </div>
                        <TextInput id="city" type="text" sizing="md" {...register("city")} />
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="school" value="Niveau scolaire recommandé" />
                            {errors.school && <p className="text-red-500">{errors.school.message}</p>}
                        </div>
                        <Select id="school" required {...register("school")}>
                            <option>Primaire</option>
                            <option>Collège</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="date" value="Date" />
                            {errors.date && <p className="text-red-500">{errors.date.message}</p>}
                        </div>
                        <TextInput id="date" type="date" sizing="md"  {...register("date")} />
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Heures de début et de fin" />
                            {errors.startTime && <p className="text-red-500">{errors.startTime.message}</p>}
                            {errors.endTime && <p className="text-red-500">{errors.endTime.message}</p>}
                        </div>
                        <TextInput id="startTime" type="time" sizing="md" placeholder="Commence a 14h00...." {...register("startTime")} />
                        <br />
                        <TextInput id="endTime" type="time" sizing="md" placeholder="Fini a 17h00...." {...register("endTime")} />
                    </div>

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Prix" />
                            {errors.price && <p className="text-red-500">{errors.price.message}</p>}
                        </div>
                        <TextInput id="price" type="text" sizing="md" {...register("price")} />
                    </div>

                    <div id="fileUpload" className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="picture" value="Ajouter une image" />
                        </div>
                        <FileInput id="picture" helperText="La photo est falcutative" {...register("picture")} />
                    </div>
                    <Button gradientMonochrome="info" type="submit" > <HiPlus /> Ajouter</Button>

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

