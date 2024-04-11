import { fakerMyOutings, fakerOutings } from "../../Pages/Outings/fakerOutings";
import { OutingFilter } from "../../Pages/Outings/typesOuting";

//Pour le général
export async function getOutings(filter: OutingFilter) {
    try {
        let response = fakerOutings;
        if (response) {
            let filteredResponse = response.filter((elt) => {
                // Filtrer par date 
                const isDateMatch = filter.date === "" || elt.info.date.split("T")[0] === filter.date;
                
                // Filtrer par prix 
                const isPriceMatch = filter.price === "" || elt.info.price === filter.price;

                // Filtrer par le niveau scolaire
                const isSchoolMatch = filter.school === "" || elt.info.school === filter.school;

                return isDateMatch && isPriceMatch && isSchoolMatch;
            });
            
            console.log(filteredResponse);
            console.log(filter.date);
            console.log(response);
            console.log(filteredResponse);
            return filteredResponse;
        } else {
            return response;
        }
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
export async function getMyOutings(filter: OutingFilter) {
    try {
        const response = fakerMyOutings;
        if (response){
            let filteredResponse = response.filter((elt) => {
                // Filtrer par date 
                const isDateMatch = filter.date === "" || elt.info.date.split("T")[0] === filter.date;
                
                // Filtrer par prix 
                const isPriceMatch = filter.price === "" || elt.info.price === filter.price;

                // Filtrer par le niveau scolaire
                const isSchoolMatch = filter.school === "" || elt.info.school === filter.school;

                return isDateMatch && isPriceMatch && isSchoolMatch;
            });
            
            return filteredResponse;

        } else{
            return response;
        }    
      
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
