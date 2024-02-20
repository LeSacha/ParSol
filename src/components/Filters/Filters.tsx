import { Button, Datepicker, Label, Select } from "flowbite-react";
import { FaPlus } from "react-icons/fa6";


export default function Filters(props: any) {

    return (
        <div className="flex flex-col w-4/5 m-auto gap-4">
            <div className="mt-4 flex justify-between gap-8">
                <Button> Afficher mes soutiens</Button>
                <Button className="" onClick={() => props.navigate("/tutoring/add")}><FaPlus className="mr-2" /> Créer une annonce</Button>
            </div>

            <div className="flex flex-wrap justify-between">
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="date" value="Date" />
                    </div>
                    <Datepicker weekStart={1} />
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="price" value="Prix" />
                    </div>
                    <Select id="price" required className="w-28">
                    <option>Gratuit</option>
                    <option>Payant</option>
                    </Select>
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="localisation" value="Lieu " />
                    </div>
                    <Select id="localisation" required className="w-28">
                    <option>Autour de moi</option>
                    <option>Mon établissement</option>
                    <option>Ma ville</option>
                    </Select>
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="school" value="Niveau scolaire" />
                    </div>
                    <Select id="school" required className="w-28">
                        <option>CP</option>
                        <option>CE1</option>
                        <option>CE2</option>
                        <option>CM1</option>
                        <option>CM2</option>
                        <option>6e</option>
                        <option>5e</option>
                        <option>4e</option>
                        <option>3e</option>
                    </Select>
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="school" value="Matière" />
                    </div>
                    <Select id="school" required className="w-28">
                        <option>Français</option>
                        <option>Maths</option>
                        <option>Espagnol</option>
                        <option>Sciences</option>
                    </Select>
                </div>
            </div>

            <div className="flex justify-center mt-2">
                <Button color="success" pill> Appliquer </Button>
            </div>
        </div>
    )
}