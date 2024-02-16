//TODO : héritage des types withDate

export enum AdsType {
    Carpooling="carpooling",
    //+ les autres type
    }


export type Comments = {
id:string,
message:string,
date:string,
}


export type Ads = {
id:string,
title?:string,
type:AdsType.Carpooling,
isAvailable:boolean,
longitude?:number,
latitude?:number, 
city?:string,
description?:string,
picture?:string,
info:CarpoolingInfo,
comment?:Comments,
userId:string, 
userName:string,
created_at:string,
updated_at:string,
}

export type AdsWithDates = {
    id:string,
    title?:string,
    type:AdsType.Carpooling,
    isAvailable:boolean,
    longitude?:number,
    latitude?:number, 
    city?:string,
    description?:string,
    picture?:string,
    info:CarpoolingInfoWithDates,
    comment?:Comments,
    userId:string, 
    userName:string,
    created_at:Date,
    updated_at:Date,
    }

export type CarpoolingInfo = {
id:string,
departure_time:string,
arrival_time?:string,
place_departure?:string,
place_arrival?:string,
space_available?:number,
adsID:string,
created_at:string,
updated_at:string,
}

export type CarpoolingInfoWithDates = {
    id:string,
    departure_time:Date,
    arrival_time?:Date,
    place_departure?:string,
    place_arrival?:string,
    space_available?:number,
    adsID:string,
    created_at:Date,
    updated_at:Date,
    }

export type Data = {
    datas:Ads[],
 }
