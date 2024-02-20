import { Button, Card } from "flowbite-react";


export default function CardList(props: any) {


    return (
        <Card className=" w-[350px] h-full md:w-[450px]" >
            <div className="flex justify-center">
                <img src={props.tutoring.picture} className="object-cover w-full h-48"/>
            </div>
            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {props.tutoring.title}
            </h5>
            <div className=" flex justify-between font-normal text-gray-700 dark:text-gray-400">
                <p>Ville: {props.tutoring.city}</p>
            </div>
            <div className="font-normal text-gray-700 dark:text-gray-400">
                <p>Matière : {props.tutoring.info.subject}</p>
                <p>Niveau scolaire : {props.tutoring.info.school_level}</p>
            </div>
            <Button className="w-24 m-auto"onClick={() => props.navigate(`/tutoring/details/${props.tutoring.id}`)}> Détails</Button>
        </Card>
    )
}