import { Datepicker, FileInput, Label, Select, TextInput, Textarea } from "flowbite-react";

export default function OutingsAdd() {

    return (
        <>
            <h1 className="text-4xl font-bold text-center mt-1">Ajouter une sortie</h1>
            <br />
            <div className="flex max-w-md flex-col gap-4 m-auto ">

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="base" value="Titre de la sortie" />
                    </div>
                    <TextInput id="base" type="text" sizing="md" />
                </div>
                
                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="comment" value="Description de la sortie" />
                    </div>
                    <Textarea id="comment" required rows={4} />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="base" value="Lieu de l'événement" />
                    </div>
                    <TextInput id="base" type="text" sizing="md" />
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="school" value="Niveau scolaire recommandé" />
                    </div>
                    <Select id="school" required>
                        <option>Primaire</option>
                        <option>Collège</option>
                    </Select>
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="date" value="Date" />
                    </div>
                    <Datepicker
                        weekStart={1}
                    />
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="base" value="Heures de début et de fin" />
                    </div>
                    <TextInput id="base" type="text" sizing="md" placeholder="Commence a 14h00...." />
                    <br />
                    <TextInput id="base" type="text" sizing="md" placeholder="Fini a 17h00...."/>
                </div>

                <div>
                    <div className="mb-2 block">
                        <Label htmlFor="base" value="Prix" />
                    </div>
                    <TextInput id="base" type="text" sizing="md" />
                </div>

                <div id="fileUpload" className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="file" value="Ajouter une image" />
                    </div>
                    <FileInput id="file" helperText="La photo est falcutative" />
                </div>

            </div>
        </>
    )
}