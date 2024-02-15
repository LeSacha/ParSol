import { faker } from "../../Pages/Tutoring/fakerTutoring";

export async function getTutorings() {
    try {
        // const { data } = await api.get("tutoring");
        const response = faker;     
        return response.datas;
    } catch (error) {
        console.log(error);
    }
}