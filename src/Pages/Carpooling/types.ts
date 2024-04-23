//TODO : héritage des types withDate

export enum AdsType {
  Carpooling = "carpooling",
  //+ les autres type
}

export type Comment = {
  id: string;
  message: string;
  date: string;
  adsId: string;
  //userId:string, au lieu de mettre userID, je mets direct le nom et l'avatar du user pour des raisons pratiques
  userName: string;
  userPicture: string;
  created_at: string;
  updated_at: string;
};

export type CommentWithDates = {
  id: string;
  message: string;
  date: Date;
  adsId: string;
  //userId: string;
  userName: string;
  userPicture: string;
  created_at: Date;
  updated_at: Date;
};

export type Ad = {
  id: string;
  title?: string;
  type: AdsType.Carpooling;
  is_available: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  comments:Comment[];
  // userId: string;
  // userName: string;
  created_at: string;
  updated_at: string;
};

export type AdWithDates = {
  id: string;
  title?: string;
  type?: AdsType.Carpooling;
  is_available?: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  comments:Comment[];
  // userId: string;
  // userName: string;
  created_at: Date;
  updated_at: Date;
};

export type Carpooling = {
  id: number;
  infoAdId:number;
  info_ad: Ad;
  departure_time?: string;
  arrival_time?: string;
  departure_place?: string;
  departure_longitude?: number;
  departure_latitude?: number;
  arrival_place?: string;
  arrival_longitude?: number;
  arrival_latitude?: number;
  space_available?: number;
  created_at: string;
  updated_at: string;
};

export type CarpoolingWithDates = {
  id: number;
  infoAdId:number;
  info_ad: AdWithDates;
  departure_time?: Date;
  arrival_time?: Date;
  departure_place?: string;
  departure_longitude?: number;
  departure_latitude?: number;
  arrival_place?: string;
  arrival_longitude?: number;
  arrival_latitude?: number;
  space_available?: number;
  created_at: Date;
  updated_at: Date;
};
export type CarpoolingForm = {
  title?: string;
  type?: AdsType.Carpooling;
  is_available?: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  departure_time?: string;
  arrival_time?: string;
  departure_place?: string;
  departure_longitude?: number;
  departure_latitude?: number;
  arrival_place?: string;
  arrival_longitude?: number;
  arrival_latitude?: number;
  space_available?: number;
  userId:number;
};
export type RawCarpoolingForm = {
  date?:string;
  title?: string;
  type?: AdsType.Carpooling;
  is_available?: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  departure_time?: string;
  arrival_time?: string;
  departure_place?: string;
  arrival_place?: string;
  space_available?: number;
};


export type Data = {
  datas: Ad[];
};

export type CommentData = {
    datas: Comment[];
}

export type Filter = { 
  place_departure?: {
    name? : string,
    longitude? : number,
    latitude? : number, 
  };
  place_arrival?: {
    name? : string,
    longitude? : number,
    latitude? : number, 
  };
  departure_time?: Date;
  userAds?: boolean; 
}

export type FormFilter = { 
  place_departure?: string; 
  place_arrival?: string;
  date?: string;
  time?:string;
  userAds?: boolean; 
}

export type addressFilter = {
  q?:string,
  limit:number,
}