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
lattitude?:number, 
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

function createRandomCarpoolingInfo( adsId:string): CarpoolingInfo {
    
    return {    
        id: uuid(),
        departure_time: faker.date.future().toISOString(),
        arrival_time: faker.date.future().toISOString(),
        place_departure: faker.location.streetAddress(),
        place_arrival: faker.location.streetAddress(),
        adsID: adsId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),}

}

const commonAds = () => {
    const id = uuid()
    return{
    id: id,
    title: faker.lorem.words(),
    type: AdsType.Carpooling,
    isAvailable: true,
    longitude: faker.location.longitude(),
    lattitude: faker.location.latitude(),
    city: faker.location.city(),
    description: faker.lorem.paragraph(),
    picture: faker.image.avatar(),
    info:createRandomCarpoolingInfo(id),
    userId: uuid(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
}
}





function createRandomCarpoolingAds(): Ads {
    const adsId = uuid();
    const carpoolingInfoId = uuid();
    const departureTime = faker.date.future().toISOString();
    const arrivalTime = faker.date.future().toISOString();
    
    return {
        id: adsId,
        title: faker.lorem.words(),
        type: AdsType.Carpooling,
        isAvailable: true,
        longitude: faker.location.longitude(),
        lattitude: faker.location.latitude(),
        city: faker.location.city(),
        description: faker.lorem.paragraph(),
        picture: faker.image.avatar(),
        info: {
            id: carpoolingInfoId,
            departure_time: departureTime,
            arrival_time: arrivalTime,
            place_departure: faker.location.streetAddress(),
            place_arrival: faker.location.streetAddress(),
            adsID: adsId,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        },
        userId: uuid(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    };
}

export const fakerCarpooling= [createRandomCarpoolingAds()]





