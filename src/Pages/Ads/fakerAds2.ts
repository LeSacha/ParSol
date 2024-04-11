import { v4 as uuid } from 'uuid';
import { faker } from '@faker-js/faker';

enum AdsType {
    Ads = "ads",
    //+ les autres type
}

type Ads = {
    id: string,
    title?: string,
    type: AdsType.Ads,
    isAvailable: boolean,
    longitude?: number,
    latitude?: number,
    city?: string,
    description?: string,
    picture?: string,
    userId: string,
    created_at: string,
    updated_at: string,
}

function createRandomAds(): Ads {
    const id = uuid();
    return {
        id: id,
        title: faker.lorem.words(),
        type: AdsType.Ads,
        isAvailable: true,
        longitude: faker.location.longitude(),
        latitude: faker.location.latitude(),
        city: faker.location.city(),
        description: faker.lorem.paragraph(),
        picture: faker.image.avatar(),
        userId: uuid(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    };
}

function generateAdsList(count: number): Ads[] {
    const AdsList: Ads[] = [];
    for (let i = 0; i < count; i++) {
        AdsList.push(createRandomAds());
    }
    return AdsList;
}

//GENERER DES CARPOOLING 
export const fakerAds: Ads[] = generateAdsList(12);








