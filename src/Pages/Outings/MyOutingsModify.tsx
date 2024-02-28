import { useQuery } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router-dom"
import { DeleteMyOutings, getMyOutingsModify } from "../../services/api/outings"
import { Button, Card, FileInput, Label, Modal, Select, TextInput, Textarea } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { HiOutlineExclamationCircle } from 'react-icons/hi';

export default function MyOutingsModify() {
    const { idMyOuting } = useParams()
    console.log(idMyOuting);


    const { data, isSuccess } = useQuery({
        queryKey: ["Myouting", `id:${idMyOuting}`],
        queryFn: () => getMyOutingsModify(idMyOuting || ""),
    });

    console.log(data);

    const { register, handleSubmit, setValue } = useForm()

    const onSubmit = (data: any) => {
        console.log(data);
    };

    useEffect(() => {
        if (isSuccess && data) {
            setValue("title", data.title);
            setValue("comment", data.description);
            setValue("city", data.city);
            setValue("school", data.info.school);
            setValue("date", data.info.date ? data.info.date.toString().split("T")[0] : "");
            setValue("startTime", data.info.start_time ? data.info.start_time.substring(0, 5) : "");
            setValue("endTime", data.info.end_time ? data.info.end_time.substring(0, 5) : "");
            setValue("price", data.info.price)
            setValue("picture", data.picture)
        }
    }, [isSuccess, data, setValue])

    const navigate = useNavigate();
    function handleBackClick() {
        navigate(`/outings/myOutings`);
    }

    /*function handleDeletClick() {
       delete({register("city")})
        
    }*/

    const removeData = async () => {
        if (idMyOuting) {
            await DeleteMyOutings(idMyOuting);
            navigate(`/outings/myOutings`);
        } else {
            console.error("Valeur a supprimer non");
        }
    }

    const [openModal, setOpenModal] = useState(false);



    return (
        <>
            <main>
                <h1 className="text-4xl font-bold text-center mt-1">Modifier la sortie</h1>
                <br />
                <div className="flex justify-center">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {isSuccess && data &&
                            <Card horizontal className="">

                                <div>
                                    <div className="mb-2 block">
                                        <Label htmlFor="title" value="Titre de la sortie" />
                                    </div>
                                    <TextInput id="title"
                                        type="text"
                                        sizing="md"
                                        placeholder="Titre"
                                        {...register("title")} />
                                </div>

                                <div className="max-w-md">
                                    <div className="mb-2 block">
                                        <Label htmlFor="comment" value="Description de la sortie" />
                                    </div>
                                    <Textarea id="comment"
                                        rows={4}
                                        placeholder="Déscription"
                                        {...register("comment")} />
                                </div>

                                <div>
                                    <div className="mb-2 block">
                                        <Label htmlFor="city" value="Lieu de l'événement" />
                                    </div>
                                    <TextInput
                                        id="city"
                                        type="text"
                                        sizing="md"
                                        placeholder="Ville"
                                        {...register("city")} />
                                </div>

                                <div className="max-w-md">
                                    <div className="mb-2 block">
                                        <Label htmlFor="school" value="Niveau scolaire recommandé" />
                                    </div>
                                    <Select id="school" {...register("school")}>
                                        <option>Primaire</option>
                                        <option>Collège</option>
                                    </Select>
                                </div>

                                <div className="max-w-md">
                                    <div className="mb-2 block">
                                        <Label htmlFor="date" value="Date" />
                                    </div>
                                    <TextInput
                                        id="date"
                                        type="date"
                                        sizing="md"
                                        {...register("date")} />
                                </div>

                                <div>
                                    <div className="mb-2 block">
                                        <Label htmlFor="base" value="Heures de début et de fin" />
                                    </div>
                                    <TextInput
                                        id="startTime"
                                        type="time"
                                        sizing="md"
                                        {...register("startTime")} />
                                    <br />
                                    <TextInput
                                        id="endTime"
                                        type="time"
                                        sizing="md"
                                        {...register("endTime")} />
                                </div>

                                <div>
                                    <div className="mb-2 block">
                                        <Label htmlFor="base" value="Prix" />
                                    </div>
                                    <Select id="school"  {...register("price")}>
                                        <option>Payant</option>
                                        <option>Gratuit</option>
                                    </Select>
                                </div>

                                <Label htmlFor="picture" value="Modifier l'image" />
                                <img src={data.picture} />
                                <div id="fileUpload" className="max-w-md">
                                    <FileInput
                                        id="picture"
                                        {...register("picture")}
                                        helperText="La photo est falcutative" />
                                </div>
                                <Button type="submit">Modifier</Button>
                                <Button onClick={handleBackClick}>Annuler</Button>
                                <Button gradientMonochrome="failure" onClick={() => setOpenModal(true)}>Supprimer</Button>
                                <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
                                    <Modal.Header />
                                    <Modal.Body>
                                        <div className="text-center">
                                            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                                            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                                Etes vous sûr de vouloir supprimer la sortie ?
                                            </h3>
                                            <div className="flex justify-center gap-4">
                                                <Button color="failure" onClick={() => removeData()}>
                                                    {"Oui, je suis sûr"}
                                                </Button>
                                                <Button color="gray" onClick={() => setOpenModal(false)}>
                                                    Non, fermer
                                                </Button>
                                            </div>
                                        </div>
                                    </Modal.Body>
                                </Modal>
                            </Card>
                        }
                    </form>
                </div>
            </main>
        </>
    )
}

