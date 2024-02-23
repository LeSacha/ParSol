import { fakerMyOutings, fakerOutings } from "../../Pages/Outings/fakerOutings";

//Pour le général
export async function getOutings() {
    try {
        const response = fakerOutings;     
        return response;
    } catch (error) {
        console.log(error);
    }
}

//Pour le boutton détail
export async function getOutingsById(id: string) {
    try {
        const response = fakerOutings.find((outing) => outing.id == id);     
       if (response) {
        return response;
       } else{
        throw Error
       }
       
        
    } catch (error) {
        console.log(error);
    }
}



//Pour MyOutings

//Général
export async function getMyOutings() {
    try {
        const response = fakerMyOutings;     
        return response;
    } catch (error) {
        console.log(error);
    }
}

//Bouton modifier

export async function getMyOutingsModify(id: string) {
    try {
        const response = fakerMyOutings.find((outing) => outing.id == id);     
       if (response) {
        return response;
       } else{
        throw Error
       }  
        
    } catch (error) {
        console.log(error);
    }
}

//Bouton supprimer

export async function DeleteMyOutings(id: string) {
    try {
        const indexToDelete = fakerMyOutings.findIndex(outing => outing.id === id);
        if (indexToDelete !== -1) {
            fakerMyOutings.splice(indexToDelete, 1);
            return true;
        } else {
            throw new Error("La sortie spécifiée n'a pas été trouvée.");
        }
    } catch (error) {
        console.log(error);
        throw new Error("La suppression de la sortie a échoué.");
    }
}
