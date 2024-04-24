// import { fakerCarpooling } from "../../Pages/Carpooling/fakerCarpooling";
import {
    Carpooling,
    CarpoolingForm,
    CarpoolingWithDates,
    Filter,
    addressFilter,
} from "../../Pages/Carpooling/types";
import { useAdressApi } from "../../hooks/useAdressApi";
import { useApi } from "../../hooks/useApi";
const api = useApi();
const adressApi = useAdressApi();

function dateCarpoolingAd(ad: Carpooling): CarpoolingWithDates {
    const dataTemp: CarpoolingWithDates = {
        ...ad,
        info_ad: {
            ...ad.info_ad,
            created_at: new Date(ad.info_ad.created_at),
            updated_at: new Date(ad.info_ad.updated_at),
        },
        departure_time: ad.departure_time
            ? new Date(ad.departure_time)
            : undefined,
        arrival_time: ad.arrival_time ? new Date(ad.arrival_time) : undefined,
        created_at: new Date(ad.created_at),
        updated_at: new Date(ad.updated_at),
    };
    return dataTemp;
}

export const getAddress = async (filter: addressFilter) => {
    const { data } = await adressApi.get("/", { params: filter });
    return data;
};

export async function getCarpoolingAds(filter: Filter) {
    try {
        const { data } = await api.get("/api/carpooling",{ params: filter });
        const datedData: CarpoolingWithDates[] = data.data.map(
            (ad: Carpooling) => dateCarpoolingAd(ad)
        );
        return { ...data, data: datedData };
    } catch (error) {
        console.log(error);
    }
}

// export async function getCarpoolingAdsById(id: string) {
//     try {
//         //const { data } = await api.get("todos");
//         const ad = fakerCarpooling.datas.find((ad) => ad.id == id);
//         if (ad) {
//             const adWithDate = dateCarpoolingAds(ad);
//             const data = { datas: adWithDate };
//             return data;
//         } else {
//             throw Error;
//         }
//     } catch (error) {
//         console.log(error);
//     }
// }
export async function getCarpoolingAdsById(id: string){
    try {
        const { data } = await api.get(`/api/carpooling/${id}`);
        const datedData: CarpoolingWithDates = dateCarpoolingAd(data.data.ad);
        return { ...data, data: datedData };
    } catch (error) {
        console.log(error);
    }
}

export async function postCarpooling(data: CarpoolingForm) {
    return api
        .post<{ ad: Carpooling; message: string }>(`/api/carpooling`, data)
        .then((data) => data.data);
}

export const postComment = async (
    adsId: string,
    userId: string,
    comment: Comment
) => {
    // try {
    //     //const {data} = await api.post('users', user);
    //     const ad = fakerCarpooling.datas.find((ad) => ad.id == adsId);
    //     if (ad) {
    //         // return data;
    //     } else {
    //         throw Error;
    //     }
    // } catch (error) {
    //     console.error("Une erreur s'est produite : ", error);
    // }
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