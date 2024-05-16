import { Button, FileInput, Label, Modal, Select, TextInput, Textarea } from "flowbite-react";
import { useContext, useState } from "react";
import { useForm, useFormState } from "react-hook-form";
import { HiPlus } from "react-icons/hi";
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useQuery } from "@tanstack/react-query";
import { addOutings } from "../../services/api/outings";
import { FormAddOuting, outingLevel, priceOuting } from "./typesOuting";
import { UserContext } from "../../contexts/userContext";


export default function OutingsAdd() {
    const user = useContext(UserContext)

    const userId = user?.id
    
    const schema = Yup.object().shape({
        title: Yup.string().required("Un titre est nécessaire."),
        description: Yup.string().min(8, "Le commentaire doit avoir au moins 8 caractères.").required(),
        city: Yup.string().required("Une ville est nécessaire."),
        schoolLevel: Yup.mixed<outingLevel>().required("Une école est nécessaire."),
        // date: Yup.string().required("Veuillez entrer une date."),
        start: Yup.string().required("Veuillez entrer une heure/une date de début."),
        end: Yup.string().required("Veuillez entrer une heure/une date de fin."),
        price: Yup.mixed<priceOuting>().required("Entrez un prix."),
        picture: Yup.string()
    })

    const [openModal, setOpenModal] = useState(false);
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver:yupResolver(schema)
    });
    // const { data } = useQuery({
    //     queryKey: ["outings"],
    //     queryFn: () => addOutings(),
    // });
      
      const onSubmit = async (addOuting: FormAddOuting) => {
        try {
            const response = await addOutings(addOuting, userId);
            console.log("Annonce ajoutée :", response);
            navigate(`/outings/myOutings`);
        } catch (error) {
            console.error("Erreur lors de l'ajout de l'annonce :", error);
        }

        // Object.keys(addOuting).forEach((key) => {
        //     formData.append(key, additionalData[key]);
        //   });

    };


    // POUR PICTURE
    // const fileHandler = (file: any) => {
    //    console.log(file);
    //    FileSystemFileEntry(file.target.files[0]) 
    //     };
      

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
                            {errors.description && <p className="text-red-500">{errors.description.message}</p>}
                        </div>
                        <Textarea id="comment"  rows={4}  {...register("description")} />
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
                            {errors.schoolLevel && <p className="text-red-500">{errors.schoolLevel.message}</p>}
                        </div>
                        <Select id="school" required {...register("schoolLevel")}>
                            <option value={"primaire"}>Primaire</option>
                            <option value={"collège"}>Collège</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="date" value="Dates / heures de début et de fin" />
                            {errors.start && <p className="text-red-500">{errors.start.message}</p>}
                            {errors.start && <p className="text-red-500">{errors.start.message}</p>}
                        </div>
                        <TextInput id="start" type="datetime-local" sizing="md"  {...register("start")} />
                        <br />
                        <TextInput id="end" type="datetime-local" sizing="md"  {...register("end")} />
                    </div>

                    {/* <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Heures de début et de fin" />
                            {errors.start && <p className="text-red-500">{errors.start.message}</p>}
                            {errors.end && <p className="text-red-500">{errors.end.message}</p>}
                        </div>
                        <TextInput id="start" type="time" sizing="md" placeholder="Commence a 14h00...." {...register("start")} />
                        <br />
                        <TextInput id="end" type="time" sizing="md" placeholder="Fini a 17h00...." {...register("end")} />
                    </div> */}

                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="base" value="Prix" />
                            {errors.price && <p className="text-red-500">{errors.price.message}</p>}
                        </div>
                        <Select id="price" required {...register("price")}>
                            <option value={"gratuit"}>Gratuit</option>
                            <option value={"payant"}>Payant</option>
                        </Select>
                    </div>

                    <div id="fileUpload" className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="picture" value="Ajouter une image" />
                        </div>
                        <FileInput id="picture" helperText="La photo est falcutative" {...register("picture")} />
                    </div>
                    {/* <Controller
                                control={control}
                                name="picture"
                                render={({ field: { onChange, value } }) => (
                                    <FileInput
                                    id="picture"                                        
                                        type="text"
                                        helperText="La photo est falcutative"
                                        onChange={(e) => {
                                            onChange(e);
                                            fileHandler(e);
                                        }}
                                        value={value}
                                    />
                                )}
                            /> */}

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

