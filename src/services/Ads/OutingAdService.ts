import { MoreThan, MoreThanOrEqual } from "typeorm";
import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Outing, outingLevel, priceOuting } from "../../entities/ads/Outing";
import { AdService } from "./AdService";
import { User } from "../../entities/users/user/User";

export class OutingAdService {
  private outingRepository = AppDataSource.getRepository(Outing);
  private adService = new AdService();
  private adRepository = AppDataSource.getRepository(Ad);

  async create(body: any): Promise<Outing> {

    const ad = (await this.adService.create(body)) as unknown as Ad;
    const outing = (await this.outingRepository.create(
      body
    )) as unknown as Outing;
    outing.info_ad = ad;
    //ad.info_outing = outing
    await this.outingRepository.save(outing);
    return outing;
  }

  async delete(id: number): Promise<void> {
    await this.outingRepository.delete(id);
  }


  async getAllOutings(query: {user?:number, schoolLevel?: outingLevel; start?: string; price?: priceOuting }): Promise<Outing[]> {
    try {
        const start = query.start ? new Date(query.start) : undefined;

        const outings = await this.outingRepository.find({
            where: {
                schoolLevel: query.schoolLevel || undefined,
                start: start && MoreThanOrEqual(start), 
                price: query.price || undefined,
                // user: query.user|| undefined,
            },
            order:{
              start:"asc"
            },
            relations: {
                info_ad: true,
               
            },
        });

        return outings;
    } catch (error) {
        // Gérez les erreurs de manière appropriée
        throw error;
    }
}
async getMyOutings(userId:number, query: {schoolLevel?: outingLevel; start?: string; price?: priceOuting }): Promise<Outing[]> {
  try {
      const start = query.start ? new Date(query.start) : undefined;

      const outings = await this.outingRepository.find({
          where: {
              schoolLevel: query.schoolLevel || undefined,
              start: start && MoreThanOrEqual(start), 
              price: query.price || undefined,
              // user: query.user|| undefined,
          },
          order:{
            start:"asc"
          },
          relations: {
              info_ad: true,
             
          },
      });

      return outings;
  } catch (error) {
      // Gérez les erreurs de manière appropriée
      throw error;
  }
}

  async findOutingById(id: number): Promise<Partial<Outing>> {
    try {
      return await this.outingRepository.findOne({
        where: {
          id,
        },
        select: {
          id: true,
          price: true,
          start: true,
          end: true,
          schoolLevel:true
        },
        relations: {
          info_ad: true
        },
      });
    } catch (err) {
      const message = err.message ? err.message : err;
      throw new Error(message);
    }
  }

  async update(id: number, body: Partial<Outing>): Promise<Outing> {
    try {
      await this.outingRepository.update(id, body);
      return this.outingRepository.findOne({
        where: {
          id,
        },
        select: {
          id: true,
          price: true,
          start: true,
          end: true,
        },
        relations: {
          info_ad: true,
        },
      });
    } catch (err) {
      const message = err.message ? err.message : err;
      throw new Error(message);
    }
  }
}
