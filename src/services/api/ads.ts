//import { adsFaker } from "../../Pages/Ads/fakerAds";

import { fakerAds } from "../../Pages/Ads/fakerAds2";

/*export async function getAds() {
    try {
        // const { data } = await api.get("tutoring");
        const response = adsFaker;
        return response.datas;
    } catch (error) {
        console.log(error);
    }
}*/

/*export async function getAdsById(id: any) {

    try {
        const ads = adsFaker;
        const toto = ads.datas;

        const ad = toto.find((ad: any) => ad.id == id);

        //return ad;
        console.log(ad);
    } catch (error) {
        console.log(error);
    }
}*/

export async function getAds() {
    try {
        const response = fakerAds;
        return response;
    } catch (error) {
        console.log(error);
    }
}

export async function getAdsById(id: any) {

    try {
        const ads = fakerAds;
        const ad = ads.find((ad) => id == ad.id);
        if (ad) {
            return ad;
        } else {
            throw Error;
        }
    } catch (error) {
        console.log(error);
    }
}