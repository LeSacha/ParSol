import { v4 as uuid } from 'uuid';
import { faker } from '@faker-js/faker';

enum AdsType {
    Tutoring="tutoring",
}

enum SubjectType {
    Math="Math",
    French="Français",
    Science="Sciences",
    English="Anglais",
    History="Histoire",
    Geography="Géographie",
    Physics="Physique",
    Chemistry="Chimie",
}

enum school_levelType {
    Cp= "CP",
    Ce1 = "CE1",
    Ce2 = "CE2",
    Cm1 = "CM1",
    Cm2 = "CM2",
    Six = "6ème",
    five = "5ème",
    Four = "4ème",
    Three = "3ème",
}
type Ads = {
    id:string,
    title?:string,
    type:AdsType.Tutoring,
    isAvailable:boolean,
    longitude?:number,
    latitude?:number, 
    city?:string,
    description?:string,
    picture?:string,
    info:TutoringInfo,
    userId:string, 
    created_at:string,
    updated_at:string,
    }

type TutoringInfo = {
    id:string,
    school_level?:school_levelType,
    disponibility?:string,
    subject?:SubjectType,
    adsID:string,
    created_at:string,
    updated_at:string,
}

function createRandomTutoringInfo( adsId:string): TutoringInfo {
    return {
        id: uuid(),
        school_level: faker.helpers.arrayElement(Object.values(school_levelType)),
        disponibility: faker.lorem.word(),
        subject: faker.helpers.arrayElement(Object.values(SubjectType)),
        adsID: adsId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    }
}

function createRandomTutoringAds(): Ads {
    const id = uuid();
    return {
        id: id,
        title: faker.lorem.words(),
        type: AdsType.Tutoring,
        isAvailable: true,
        longitude: faker.location.longitude(),
        latitude: faker.location.latitude(),
        city: faker.location.city(),
        description: faker.lorem.paragraph(),
        picture: faker.image.avatar(),
        info: createRandomTutoringInfo(id),
        userId: uuid(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    }
}

function generateTutoringAdsList(count: number): Ads[] {
    const TutoringAdsList = [];
    for (let i = 0; i < count; i++) {
        TutoringAdsList.push(createRandomTutoringAds());
    }
    return TutoringAdsList;
}

export const fakerTutoring = generateTutoringAdsList(10);