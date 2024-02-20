import { Button, Card, FileInput, Label, Select, TextInput, Textarea } from "flowbite-react";


export default function FormTutoring(props: any) {
    
    
    return (
        <>
            <Card>
                <form onSubmit={props.handleSubmit(((data: any) => console.log(data)))}>
                    <div className="flex max-w-md flex-col gap-4 m-auto mt-6">
                        <div>
                            <div className="mb-2 block">
                            <Label htmlFor="title" value="Titre de l'annonce :" />
                            </div>
                            <TextInput id="title" type="text" sizing="sm" {...props.register("title")} />
                        </div>
                        <div>
                            <div className="mb-2 block">
                            <Label htmlFor="category" value="Catégorie" />
                            </div>
                            <Select id="category" required {...props.register("category")}>
                                <option>Objet trouvé/perdu</option>
                                <option>Covoiturage</option>
                                <option>Sortie extra scolaire</option>
                                <option>Annonce</option>
                                <option>Soutien scolaire</option>
                            </Select>
                        </div>
                        <div>
                            <div className="mb-2 block">
                            <Label htmlFor="school_level" value="Niveau scolaire :" />
                            </div>
                            <Select id="school_level" required {...props.register("school_level")}>
                                <option>CP</option>
                                <option>CE1</option>
                                <option>CE2</option>
                                <option>CM1</option>
                                <option>CM2</option>
                                <option>6ème</option>
                                <option>5ème</option>
                                <option>4ème</option>
                                <option>3ème</option>
                            </Select>
                        </div>
                        <div>
                            <div className="mb-2 block">
                            <Label htmlFor="subject" value="Matière :" />
                            </div>
                            <Select id="subject" required {...props.register("subject")}>
                                <option>Français</option>
                                <option>Maths</option>
                                <option>Anglais</option>
                                <option>Espagnol</option>
                                <option>Histoire</option>
                                <option>Sciences</option>
                                <option>Flute</option>
                            </Select>
                        </div>
                        <div>
                            <div className="mb-2 block">
                            <Label htmlFor="disponobility" value="Disponibilités :" />
                            </div>
                            <Select id="disponobility" required {...props.register("disponobility")}>
                                <option>Lundi</option>
                                <option>Mardi</option>
                                <option>Mercredi</option>
                                <option>Jeudi</option>
                                <option>Vendredi</option>
                                <option>Week end</option>
                            </Select>
                        </div>
                        <div className="max-w-md">
                            <div className="mb-2 block">
                            <Label htmlFor="description" value="Votre message :" />
                            </div>
                            <Textarea id="description" placeholder="Votre message..." required rows={4} {...props.register("description")} />
                        </div>
                        <div id="fileUpload" className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="picture" value="Ajouter une image :" />
                            </div>
                            <FileInput id="picture" helperText="" />
                        </div>
                        <div className="flex justify-center gap-4">
                            <Button className="w-24" color="gray" onClick={() => props.navigate("/tutoring")}>Retour</Button>
                            <Button className="w-24" type="submit">Envoyer</Button>
                        </div>
                    </div>
                </form>
            </Card>
        </>
    )
}