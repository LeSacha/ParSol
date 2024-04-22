// import { OutingFilter } from "../../Pages/Outings/typesOuting";

export class OutingDataFilter {


  filterOuting(data: any, filter:any) {

    if (data) {
      let filteredData = data.filter(
        (elt: { outing: { date: string; price: string; school: string } }) => {
          // Filtrer par date
          const isDateMatch =
            filter.date === "" || elt.outing.date.split("T")[0] === filter.date;
          console.log("🚀 ~ filteredData ~ isDateMatch:", isDateMatch);

          // // Filtrer par prix
          const isPriceMatch =
            filter.price === "" || elt.outing.price === filter.price;

          // // Filtrer par le niveau scolaire
          const isSchoolMatch =
            filter.school === "" || elt.outing.school === filter.school;

          return isDateMatch && isPriceMatch && isSchoolMatch;
        }
      );
      console.log("🚀 ~ getOutings ~ filteredData:", filteredData);
      return filteredData;
    } else {
      console.log("🚀 ~ getOutings ~ data:", data);
      return data;
    }
  }
}
