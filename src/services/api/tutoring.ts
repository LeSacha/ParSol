import { fakerTutoring } from "../../Pages/Tutoring/fakerTutoring";

// récupération de la liste des soutiens
export async function getTutorings() {
    try {
        // const { data } = await api.get("tutoring");
        const response = fakerTutoring; 
        // return data;    
        return response;
        // console.log(response);
        
    } catch (error) {
        console.log(error);
    }
}

// récupération d'un soutien par son Id
export async function getTutoringById(id: any) {
    try {
        // const { data } = await api.get(`tutoring/${id}`);
        const tutorings = fakerTutoring;
        const tutoring = tutorings.find((tutoring) => tutoring.id == id);        
        return tutoring;
    } catch ( error ) {
        console.log(error);
    }
}

// création d'un nouveau soutien
/*
export async function createTutoring(id:any) {

    try {
        // const { data } = await api.post("tutoring", body);
        // return data;
    } catch (error) {
        console.log(error);
    }
}
*/


// Suppression d'un soutien
/* 
export async function deleteTutoring(id: string) {
    try {
        const { data } = await api.delete(`tutoring/${id}`);
        return data;
    } catch (error) {
        console.log(error);
    }
}
*/


// Modification d'un soutien
/* 
export async function updateTutoring(id: string, body:any) {
    try {
        const { data } = await api.put(`tutoring/${id}`, body);
        return data;
    } catch (error) {
        console.log(error);
    }
}
*/