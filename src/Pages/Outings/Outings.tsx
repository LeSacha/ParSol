import { Button, Card, Datepicker, Dropdown } from "flowbite-react";

export default function Outings() {



    return (
        <>
            <div className="flex justify-evenly mb-4">
                <Dropdown label="Prix" dismissOnClick={false}>
                    <Dropdown.Item>Gratuit</Dropdown.Item>
                    <Dropdown.Item>Payant</Dropdown.Item>
                </Dropdown>

                <Dropdown label="Date" dismissOnClick={false}>
                    <Datepicker
                        weekStart={1} // Monday
                    />

                </Dropdown>
                <Dropdown label="Niveau scolaire" dismissOnClick={false}>
                    <Dropdown.Item>Primaire</Dropdown.Item>
                    <Dropdown.Item>Collége</Dropdown.Item>
                </Dropdown>
            </div>

            <div className="flex justify-around">
                <div>
                    <input type="checkbox" />
                    <label htmlFor="checkbox">Mes sorties</label>
                </div>
                <Dropdown label="Lieu" dismissOnClick={false}>
                    <Dropdown.Item>Gratuit</Dropdown.Item>
                    <Dropdown.Item>Payant</Dropdown.Item>
                </Dropdown>

            </div >

            <div className="flex justify-center mt-2">
                <Button color="success" pill>Appliquer</Button>
            </div>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
            <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Sortie pédagogique
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Sortie au chenil
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Prix : gratuit
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    A Morestel a partir de 14h00.
                </p>
            </Card>
            
            <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Sortie pédagogique
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Sortie au chenil
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Prix : gratuit
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    A Morestel a partir de 14h00.
                </p>
            </Card>
            <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Sortie pédagogique
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Sortie au chenil
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Prix : gratuit
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    A Morestel a partir de 14h00.
                </p>
            </Card>
            <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Sortie pédagogique
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Sortie au chenil
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Prix : gratuit
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    A Morestel a partir de 14h00.
                </p>
            </Card>
            <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Sortie pédagogique
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Sortie au chenil
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Prix : gratuit
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    A Morestel a partir de 14h00.
                </p>
            </Card>
            <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Sortie pédagogique
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Sortie au chenil
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Prix : gratuit
                </p>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    A Morestel a partir de 14h00.
                </p>
            </Card>
            </div>
        </>
    )
}