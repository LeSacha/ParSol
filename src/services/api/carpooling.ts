import { fakerCarpooling } from "../../Pages/Carpooling/fakerCarpooling";
import { Ads, AdsWithDates } from "../../Pages/Carpooling/types";
//import { useApi } from "../../hooks/useApi";

//const api = useApi();

function DateCarpoolingAds (ads: Ads):AdsWithDates {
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
    };
    return dataTemp;
};

export async function getCarpoolingAds() {
    try {
        //const { data } = await api.get("todos");
        const dataTemp: AdsWithDates[] = fakerCarpooling.datas.map((data) => (DateCarpoolingAds(data)));
        const data = { datas: dataTemp };
        return data;
    } catch (error) {
        console.log(error);
    }
}

export async function getCarpoolingAdsById(id: string) {
    try {
        //const { data } = await api.get("todos");
        const ad = fakerCarpooling.datas.find((ad) => ad.id == id);
        if (ad) {
            const adWithDate = DateCarpoolingAds(ad)
            const data = { datas: adWithDate };
            return data;
        } else {
            throw Error;
        }
    } catch (error) {
        console.log(error);
    }
}
