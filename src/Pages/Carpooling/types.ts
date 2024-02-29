//TODO : héritage des types withDate

export enum AdsType {
  Carpooling = "carpooling",
  //+ les autres type
}

export type AdsComment = {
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

export type AdsCommentWithDates = {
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

export type Ads = {
  id: string;
  title?: string;
  type: AdsType.Carpooling;
  isAvailable: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  info: CarpoolingInfo;
  comments:AdsComment[];
  userId: string;
  userName: string;
  created_at: string;
  updated_at: string;
};

export type AdsWithDates = {
  id: string;
  title?: string;
  type: AdsType.Carpooling;
  isAvailable: boolean;
  longitude?: number;
  latitude?: number;
  city?: string;
  description?: string;
  picture?: string;
  info: CarpoolingInfoWithDates;
  comments:AdsCommentWithDates[];
  userId: string;
  userName: string;
  created_at: Date;
  updated_at: Date;
};

export type CarpoolingInfo = {
  id: string;
  departure_time: string;
  arrival_time?: string;
  place_departure?: string;
  place_arrival?: string;
  space_available?: number;
  adsID: string;
  created_at: string;
  updated_at: string;
};

export type CarpoolingInfoForm = { 
  date:string;
  departure_time: string;
  arrival_time?: string;
  space_available?: number;
  description?:string;
  place_departure?: string;
  place_arrival?: string;

}

export type CarpoolingInfoWithDates = {
  id: string;
  departure_time: Date;
  arrival_time?: Date;
  place_departure?: string;
  place_arrival?: string;
  space_available?: number;
  adsID: string;
  created_at: Date;
  updated_at: Date;
};

export type Data = {
  datas: Ads[];
};

export type CommentsData = {
    datas: AdsComment[];
}

export type Filter = { 
  place_departure?: string; //en pratique plutôt latitude logitude
  place_arrival?: string;
  departure_time?: Date;
  userAds?: boolean; 
}

export type FormFilter = { 
  place_departure?: string; //en pratique plutôt latitude logitude
  place_arrival?: string;
  date?: string;
  time?:string;
  userAds?: boolean; 
}

export type addressFilter = {
  q?:string,
  limit:number,
}