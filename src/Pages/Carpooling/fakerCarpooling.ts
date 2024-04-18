// import { v4 as uuid } from 'uuid';
// import { faker } from '@faker-js/faker';
// import { Ads, AdsComment, AdsType, CarpoolingInfo, Data } from './types';

// function createRandomComment(adsID:string):AdsComment { 
//     return { 
//         id:uuid(),
//         message:faker.lorem.paragraph(),
//         date:new Date().toISOString(),
//         adsId:adsID,
//         userName: faker.person.fullName(),
//         userPicture: faker.image.avatar(),
//         created_at:new Date().toISOString(),
//         updated_at:new Date().toISOString(),
//     } 
// }

// //Générer des commentaires associés aux annonces 
// function generateCommentsListByAd(count: number,adsId:string): AdsComment[] {
//     const commentsList: AdsComment[] = [];
//     for (let i = 0; i < count; i++) {
        
//         commentsList.push(createRandomComment(adsId));
//     }
//     return commentsList;
// }

// function createRandomCarpoolingInfo( adsId:string): CarpoolingInfo {
//    return {    
//         id: uuid(),
//         departure_time: faker.date.future().toISOString(),
//         arrival_time: faker.date.future().toISOString(),
//         place_departure: faker.location.streetAddress(),
//         place_arrival: faker.location.streetAddress(),
//         space_available:faker.number.int({max:5}),
//         adsID: adsId,
//         created_at: new Date().toISOString(),
//         updated_at: new Date().toISOString(),}
// }

// function createRandomCarpoolingAds(): Ads {
//     const id = uuid();
//     const numberOfComments:number = faker.number.int({min:3,max:7});
//     return {
//         id: id,
//         title: faker.lorem.words(),
//         type: AdsType.Carpooling,
//         isAvailable: true,
//         longitude: faker.location.longitude(),
//         latitude: faker.location.latitude(),
//         city: faker.location.city(),
//         description: faker.lorem.paragraph(),
//         picture: faker.image.avatar(),
//         info: createRandomCarpoolingInfo(id),
//         comments:generateCommentsListByAd(numberOfComments, id),
//         userId: uuid(),
//         userName:faker.person.fullName(),
//         created_at: new Date().toISOString(),
//         updated_at: new Date().toISOString(),
//     };
// }

// function createCarpoolingAdsFixedUser(): Ads {
//     const id = uuid();   
//     const numberOfComments:number = faker.number.int({min:3,max:7});
//     return {
//         id: id,
//         title: faker.lorem.words(),
//         type: AdsType.Carpooling,
//         isAvailable: true,
//         longitude: faker.location.longitude(),
//         latitude: faker.location.latitude(),
//         city: faker.location.city(),
//         description: faker.lorem.paragraph(),
//         picture: "https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/905.jpg",
//         info: createRandomCarpoolingInfo(id),
//         comments:generateCommentsListByAd(numberOfComments, id),
//         userId: "d605f973-ecb4-466d-ae3e-47fdbeb57f5e",
//         userName:"Jean Sylvain WEBER",
//         created_at: new Date().toISOString(),
//         updated_at: new Date().toISOString(),
//     };
// }

// function generateCarpoolingAdsList(count: number): Ads[] {
//     const carpoolingAdsList: Ads[] = [];
//     for (let i = 0; i < count; i++) {
        
//         carpoolingAdsList.push(createRandomCarpoolingAds());
//     }
//     return carpoolingAdsList;
// }

// function generateCarpoolingAdFixedUser(count: number): Ads[] {
//     const carpoolingAdsList: Ads[] = [];
//     for (let i = 0; i < count; i++) {
        
//         carpoolingAdsList.push(createCarpoolingAdsFixedUser());
//     }
//     return carpoolingAdsList;
// }

// function addComment(adsId:string,userId:string,comment:AdsComment){

// }

// //Générer des annonces de carpooling 
// const fakerCarpoolingAdsonly: Ads[] = generateCarpoolingAdsList(20);
// const fakerCarpoolingAdsWithFixedUser = generateCarpoolingAdFixedUser (10);
// fakerCarpoolingAdsWithFixedUser.forEach(ad => fakerCarpoolingAdsonly.push(ad));

// export const fakerCarpooling: Data = {
//     datas:fakerCarpoolingAdsonly,
// }

// console.log(fakerCarpooling) 








