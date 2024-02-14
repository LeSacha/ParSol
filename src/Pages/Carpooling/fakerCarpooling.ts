import { v4 as uuid } from 'uuid';
enum AdsType {
    Carpooling="carpooling",
    //+ les autres type
    }

type Ads = {
id:string,
title?:string,
type:AdsType.Carpooling,
isAvailable:boolean,
longitude?:string,
lattitude?:string, 
city?:string,
description?:string,
picture?:string,
info:CarpoolingInfo,
userId:string, 
created_at:string,
updated_at:string,
}

type CarpoolingInfo = {
id:string,
departure_time?:string,
arrival_time:string,
place_departure?:string,
place_arrival?:string,
adsID:string,
created_at:string,
updated_at:string,
}

export const fakerCarpooling:Ads[] = [
    {
        id:"string",
        title:"",
        type: AdsType.Carpooling,
        isAvailable:true,
        info: {
            id:"",
            departure_time:"string",
            arrival_time:"string",
            place_departure:"string",
            place_arrival:"string",
            adsID:"string",
            created_at:"lundi",
            updated_at:"lundi",
        },
        userId:uuid(),
        created_at:"lundi",
        updated_at:"lundi",
    },   

]

