import { v4 as uuid } from "uuid";
import { faker } from "@faker-js/faker";

enum AdsType {
  Carpooling = "carpooling",
  Outings = "outings",
  //+ les autres type
}

type Ads = {
  id: string;
  title?: string;
  type: AdsType.Outings;
  isAvailable: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  info: OutingsInfo;
  userId: string;
  created_at: string;
  updated_at: string;
};

type OutingsInfo = {
    id:string,
    start_time:string,
    end_time:string,
    price:string,
    adsID:string,
    created_at:string,
    updated_at:string,
    }

function createdRadomOutingsinfo( adsId:string): OutingsInfo {
    return {
        id: uuid(),
        start_time: faker.number.bigInt(10).toString(),
        end_time: faker.number.bigInt(10).toString(),
        price: faker.commerce.price().toString(),
        adsID: adsId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),}
    }


function createdRadomOutingsads():Ads{
    const id = uuid();
    return {
        id: id,
        title: faker.lorem.words(),
        type: AdsType.Outings,
        isAvailable: true,
        longitude: faker.location.longitude(),
        latitude: faker.location.latitude(),
        city: faker.location.city(),
        description: faker.lorem.paragraph(),
        picture: faker.image.avatar(),
        info: createdRadomOutingsinfo(id),
        userId: uuid(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    }
}

function generateOutingsAdsList(count: number): Ads[] {
    const outingsAdsList: Ads[] = [];
    for (let i = 0; i < count; i++) {
        outingsAdsList.push(createdRadomOutingsads());
    }
    return outingsAdsList;
}

//GENERER DES OUTINGS
export const fakerOutings: Ads[] = generateOutingsAdsList(20);