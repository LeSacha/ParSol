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
    date:string,
    start_time:string,
    end_time:string,
    price:string,
    school:string,
    adsID:string,
    created_at:string,
    updated_at:string,
    }

    function padZero(number: number) {
        return number < 10 ? "0" + number : number;
    }

    function randomSchool() {
       
        const randomNumber = Math.random();
    
        return randomNumber < 0.5 ? "Primaire" : "Collège";
    }

    function randomPrice() {
       
        const randomNumber = Math.random();
    
        return randomNumber < 0.5 ? "Gratuit" : "Payant";
    }
    
    function createdRadomOutingsinfo(adsId: string): OutingsInfo {
        const date = faker.date.anytime();
        const hours = padZero(date.getHours());
        const minutes = padZero(date.getMinutes());
        const schoolDisplay = randomSchool()
        const priceDisplay = randomPrice()
    
        return {
            id: uuid(),
            date: faker.date.anytime().toISOString(),
            start_time: `${hours}:${minutes}`,
            end_time: `${hours}:${minutes}`,
            price: priceDisplay,
            school: schoolDisplay,
            adsID: adsId,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };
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

function createdRadomMyOutingsads():Ads{
    const id = uuid();
    return {
        id:  id,
        title: faker.lorem.words(),
        type: AdsType.Outings,
        isAvailable: true,
        longitude: faker.location.longitude(),
        latitude: faker.location.latitude(),
        city: faker.location.city(),
        description: faker.lorem.paragraph(),
        picture: faker.image.avatar(),
        info: createdRadomOutingsinfo(uuid()),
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

function generateRadomMyOutingsads(count: number): Ads[] {
    const outingsMyList: Ads[] = [];
    for (let i = 0; i < count; i++) {
        outingsMyList.push(createdRadomMyOutingsads());
    }
    return outingsMyList;
}



//GENERER DES OUTINGS
/*export const fakerMyOutingsAdd: Ads[] = generateRadomMyOutingsads(5)
fakerMyOutingsAdd.forEach(ad => fakerOutings.push(ad));*/

export const fakerMyOutings: Ads[] = generateRadomMyOutingsads(5);

export const fakerOutings: Ads[] = generateOutingsAdsList(20);

