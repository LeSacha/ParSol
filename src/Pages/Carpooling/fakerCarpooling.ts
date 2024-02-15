import { v4 as uuid } from 'uuid';
import { faker } from '@faker-js/faker';

enum AdsType {
    Carpooling="carpooling",
    //+ les autres type
    }

type Ads = {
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
userId:string, 
userName:string,
created_at:string,
updated_at:string,
}

type CarpoolingInfo = {
id:string,
departure_time?:string,
arrival_time:string,
place_departure?:string,
place_arrival?:string,
space_available?:number,
adsID:string,
created_at:string,
updated_at:string,
}

type Data = {
    datas:Ads[],
 }

function createRandomCarpoolingInfo( adsId:string): CarpoolingInfo {
   return {    
        id: uuid(),
        departure_time: faker.date.future().toISOString(),
        arrival_time: faker.date.future().toISOString(),
        place_departure: faker.location.streetAddress(),
        place_arrival: faker.location.streetAddress(),
        space_available:faker.number.int({max:5}),
        adsID: adsId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),}

}

function createRandomCarpoolingAds(): Ads {
    const id = uuid();
    return {
        id: id,
        title: faker.lorem.words(),
        type: AdsType.Carpooling,
        isAvailable: true,
        longitude: faker.location.longitude(),
        latitude: faker.location.latitude(),
        city: faker.location.city(),
        description: faker.lorem.paragraph(),
        picture: faker.image.avatar(),
        info: createRandomCarpoolingInfo(id),
        userId: uuid(),
        userName:faker.person.fullName(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    };
}

function generateCarpoolingAdsList(count: number): Ads[] {
    const carpoolingAdsList: Ads[] = [];
    for (let i = 0; i < count; i++) {
        
        carpoolingAdsList.push(createRandomCarpoolingAds());
    }
    return carpoolingAdsList;
}

//GENERER DES CARPOOLING 
const fakerCarpoolingAdsonly: Ads[] = generateCarpoolingAdsList(10);

export const fakerCarpooling: Data = {
    datas:fakerCarpoolingAdsonly,
}











