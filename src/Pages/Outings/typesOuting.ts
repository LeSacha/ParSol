export type FormAddOuting = {
  title: string;
  description: string;
  city: string;
  schoolLevel: outingLevel;
  // date: string;
  start: string; 
  end: string; 
  price: priceOuting;
  picture?: string;
};


// export type Outings = {
//   price: priceOuting,
//   schoolLevel: outingLevel,
//   start: Date,
//   end: Date
// }

export type OutingsWithDates = {
  price: priceOuting,
  schoolLevel: outingLevel,
  start: Date,

}

export enum priceOuting {
  gratuit = "gratuit",
  payant = "payant",
}
export enum outingLevel {
  primaire = "primaire",
  college = "collège",
}

export type OutingFilter = {
  start: Date;
  price: priceOuting;
  schoolLevel: outingLevel;
};

export type MyOutingFilter = {
  start: Date;
  price: priceOuting;
  schoolLevel: outingLevel;
  userId: number;
};


export type FormUpdateOuting = {
  idAd?: number
  title?: string;
  description?: string;
  city?: string;
  schoolLevel?: outingLevel;
  start?: string; 
  end?: string; 
  price?: priceOuting;
  picture?: string;
};
