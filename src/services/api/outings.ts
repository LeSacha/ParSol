import { fakerMyOutings, fakerOutings } from "../../Pages/Outings/fakerOutings";
import { FormAddOuting, OutingFilter, OutingsWithDates } from "../../Pages/Outings/typesOuting";
import { useApi } from "../../hooks/useApi";

const api = useApi();


// function dateOutingAd(ad: Outings): OutingsWithDates {
//   const dataTemp: OutingsWithDates = {
//     ...ad,
//     start: ad.start ? new Date(ad.start) : undefined,
//     end: ad.end ? new Date(ad.end) : undefined,
//   };
//   return dataTemp;
// }

// function dateOutingAd(ad: OutingFilter): OutingsWithDates {
//   const dataTemp: OutingsWithDates = {
//     ...ad,
//     start: ad.start ? new Date(ad.start) : undefined,
//   };
//   return dataTemp;
// }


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
    const { data } = await api.get(`/api/outing`,  { params: { ...filter, userId } });

    console.log("🚀 ~ getOutings ~ filter:", filter);
    console.log("test", data.outing);

    return data.outing;
  } catch (error) {
    console.log(error);
  }
}

//Bouton modifier

export async function getMyOutingsModify(id: string) {
  try {
    const { data } = await api.get(`/api/outing/${id}`);
    console.log(data.data);

    return data.data;
  } catch (error) {
    console.log(error);
  }
}

//Bouton supprimer

// export async function DeleteMyOutings(id: string) {
//   try {
//     const indexToDelete = fakerMyOutings.findIndex(
//       (outing) => outing.id === id
//     );
//     if (indexToDelete !== -1) {
//       fakerMyOutings.splice(indexToDelete, 1);
//       return true;
//     } else {
//       throw new Error("La sortie spécifiée n'a pas été trouvée.");
//     }
//   } catch (error) {
//     console.log(error);
//     throw new Error("La suppression de la sortie a échoué.");
//   }
// }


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

export async function addOutings(data: FormAddOuting) {
  try {
    // Ajout des valeurs manquante au input
    const outingData = { ...data, type: "outing", is_available: true, longitude: 0, latitude:0 };

    const response = await api.post(`/api/outing`, outingData);
    console.log("Annonce ajoutée :", response.data.outing);
    return response.data.outing;
  } catch (error) {
    console.error("Erreur lors de l'ajout de l'annonce :", error);
    throw error;
  }
}

