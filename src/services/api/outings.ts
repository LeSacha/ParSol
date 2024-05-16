import { useContext } from "react";
import { fakerMyOutings, fakerOutings } from "../../Pages/Outings/fakerOutings";
import { FormAddOuting, FormUpdateOuting, OutingFilter, OutingsWithDates } from "../../Pages/Outings/typesOuting";
import { useApi } from "../../hooks/useApi";
import { UserContext } from "../../contexts/userContext";

const api = useApi();

export async function getOutings(filter: OutingFilter) {
  try {
    const { data } = await api.get(`/api/outing`, { params: filter });

    console.log("🚀 ~ getOutings ~ filter:", filter);
    console.log("test", data.outing);

    return data.outing;
  } catch (error) {
    console.log(error);
  }
}

//Pour le boutton détail
export async function getOutingsById(id: string) {
  try {
    const { data } = await api.get(`/api/outing/${id}`);
    console.log(data.data);

    return data.data;
  } catch (error) {
    console.log(error);
  }
}

//Pour MyOutings

//Général
export async function getMyOutings(filter: OutingFilter, userId: number) {
  try {
    const { data } = await api.get(`/api/myoutings`,  { params: { ...filter, userId } });

    console.log("🚀 ~ getMyOutings ~ userId:", userId)
    console.log("🚀 ~ getOutings ~ filter:", filter);
    console.log("test", data.outing);
    
    return data.outing;
  } catch (error) {
    console.log(error);
  }
}

//Bouton modifier detail

export async function getMyOutingsModify(id: string) {
  try {
    const { data } = await api.get(`/api/outing/${id}`);
    console.log(data.data);

    return data.data;
  } catch (error) {
    console.log(error);
  }
}

//Pour modifier
export async function putOutingsModify(id:string, data:any) {
  try {
      const response = await api.put(`/api/outing/${id}`, data);
      console.log("Mise à jour effectuée :", response.data);
      return response.data;
  } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
      throw error;
  }
}

//Pour supprimer
export async function DeleteMyOutings(id: string) {
  try {
    const response = await api.delete(`/api/ad/outing/${id}`);
    if (response.status === 200) {
      return true;
    } else {
      throw new Error("La suppression de la sortie a échoué.");
    }
  } catch (error) {
    console.log(error);
    throw new Error("La suppression de la sortie a échoué.");
  }
}



//add outing
export async function addOutings(data: FormAddOuting, userId: number | undefined) {
  try {
    if (!userId) {
      throw new Error("UserId is undefined");
    }

    const outingData = { ...data, type: "outing", is_available: true, longitude: 0, latitude:0, userId };

    const response = await api.post(`/api/outing`, outingData);
    console.log("Annonce ajoutée :", response.data.outing);
    return response.data.outing;
  } catch (error) {
    console.error("Erreur lors de l'ajout de l'annonce :", error);
    throw error;
  }
}

