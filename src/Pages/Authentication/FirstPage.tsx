import { Avatar, Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function FirstPage() {

    const navigate = useNavigate ()
    
    return (<>
    <main className=" flex flex-col justify-center h-dvh">
    <div className="text-3xl text-center">PARENTS SOLIDAIRES</div>
     <div className="flex h-30% justify-center">
        
     <Avatar img="" rounded bordered color="gray" className="h-[100px] w-[100px]" />
         </div>
         <div className="text-2xl text-center">L'application dédiée aux parents d'élèves, blabla</div>

         <Button onClick={() => navigate ("/authentication/ChoicePage")}>Entrer</Button>
         
         </main>
         </>
         )
}