import { fakerCarpooling } from "../../Pages/Carpooling/fakerCarpooling";
import {
    Ads,
    AdsComment,
    AdsWithDates,
    Filter,
} from "../../Pages/Carpooling/types";
import { useAdressApi } from "../../hooks/useAdressApi";
import { useApi } from "../../hooks/useApi";
const api= useApi();
const adressApi = useAdressApi();

function dateCarpoolingAds(ads: Ads): AdsWithDates {
    const dataTemp: AdsWithDates = {
        ...ads,
        created_at: new Date(ads.created_at),
        updated_at: new Date(ads.updated_at),
        info: {
            ...ads.info,
            created_at: new Date(ads.info.created_at),
            updated_at: new Date(ads.info.updated_at),
            departure_time: new Date(ads.info.departure_time),
            arrival_time: ads.info.arrival_time
                ? new Date(ads.info.arrival_time)
                : undefined,
        },
        comments: ads.comments.map((comment) => ({
            ...comment,
            created_at: new Date(comment.created_at),
            updated_at: new Date(comment.updated_at),
            date: new Date(comment.date),
        })),
    };
    return dataTemp;
}

export const getAdress = async (filter:Filter) => {
    const { data } = await adressApi.get("/", { params: filter });
    return data;
  };

export async function getCarpoolingAds(filter: Filter) {
    try {
        //const { data } = await api.get("todos");
        let dataTemp: AdsWithDates[] = fakerCarpooling.datas.map((data) =>
            dateCarpoolingAds(data)
        );
        if (filter.userAds) {
            dataTemp = dataTemp.filter(
                (Ad) =>
                    Ad.userId == "d605f973-ecb4-466d-ae3e-47fdbeb57f5e"
            );
        }
        if (filter.place_departure) {
            //TODO filtrage lieu de départ
        }
        if (filter.place_arrival) {
            //TODO filtrage lieu d'arrivée
        }
        if (filter.departure_time) {
            //Filtrage heure de départ "à partir de" 
            dataTemp = dataTemp.filter(
              (Ad) =>
              filter.departure_time && Ad.info.departure_time > filter.departure_time
          );
        }
        const data = { datas: dataTemp };
        return data;
    } catch (error) {
        console.log(error);
    }
}

// export async function getCarpoolingAds(filter: Filter) {
//     try {
//         //const { data } = await api.get("todos");
//         const dataTemp: AdsWithDates[] = fakerCarpooling.datas.map((data) =>
//             dateCarpoolingAds(data)
//         );
//         if (filter.userAds) {
//             const userAds: AdsWithDates[] = dataTemp.filter(
//                 (userAd) =>
//                     userAd.userId == "d605f973-ecb4-466d-ae3e-47fdbeb57f5e"
//             );
//             const data = { datas: userAds };
//             return data;
//         } else {
//             const data = { datas: dataTemp };
//             return data;
//         }
//     } catch (error) {
//         console.log(error);
//     }
// }

export async function getCarpoolingAdsById(id: string) {
    try {
        //const { data } = await api.get("todos");
        const ad = fakerCarpooling.datas.find((ad) => ad.id == id);
        if (ad) {
            const adWithDate = dateCarpoolingAds(ad);
            const data = { datas: adWithDate };
            return data;
        } else {
            throw Error;
        }
    } catch (error) {
        console.log(error);
    }
}

export const postComment = async (
    adsId: string,
    userId: string,
    comment: AdsComment
) => {
    try {
        //const {data} = await api.post('users', user);
        const ad = fakerCarpooling.datas.find((ad) => ad.id == adsId);
        if (ad) {
            // return data;
        } else {
            throw Error;
        }
    } catch (error) {
        console.error("Une erreur s'est produite : ", error);
    }
};
// export async function getCommentsByAdId(id: string) {
//     try {
//         //const { data } = await api.get("todos");
//         const comments = adsComments.datas.filter((comment) => comment.adsId == id);
//         if (comments) {
//             const commentsWithDate:AdsCommentWithDates[] = comments.map(adsComment=>dateAdsComments(adsComment))
//             const data = {datas: commentsWithDate}
//             return data;
//         }
//          else {
//             throw Error;
//         }
//     } catch (error) {
//         console.log(error);
//     }
// }
export const getComments = async (id:number) => {
    try {
        const {data} = await api.get(`/api/ad/${id}`);
     
        console.log("🚀 ~ getComments ~ data:", data);
        return data
        
    } catch (error) {
        console.error("Une erreur s'est produite : ", error);
    }
};