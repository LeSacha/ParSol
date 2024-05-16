import { MoreThan, MoreThanOrEqual } from "typeorm";
import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Outing, outingLevel, priceOuting } from "../../entities/ads/Outing";
import { AdService } from "./AdService";
import { User } from "../../entities/users/user/User";
import { NotFoundError } from "../../errors/errors";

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
    const result = await this.outingRepository.delete(id);
    if (result.affected === 0) {
      throw new Error("La suppression a échoué, l'annonce n'existe pas avec l'id " + id);
    }
  }

  async getAllOutings(query: {
    schoolLevel?: outingLevel;
    start?: string;
    price?: priceOuting;
  }): Promise<Outing[]> {
    const start = query.start ? new Date(query.start) : undefined;

    const outings = await this.outingRepository.find({
      where: {
        schoolLevel: query.schoolLevel || undefined,
        start: start && MoreThanOrEqual(start),
        price: query.price || undefined,
        // user: query.user|| undefined,
      },
      order: {
        start: "asc",
      },
      relations: {
        info_ad: true,
      },
    });
    if (outings.length === 0) {
      throw new NotFoundError("Aucune annonce trouvé");
    }
    return outings;
  }

  async getMyOutings(userId: number): Promise<Outing[]> {
    const outings = await this.outingRepository.find({
      where: {
        info_ad: {
          userId: userId,
        },
      },
      order: {
        start: "asc",
      },
      relations: {
        info_ad: true,
      },
    });
    if (outings.length === 0) {
      throw new NotFoundError("Aucune sortie trouvée pour cet utilisateur.");
    }
    return outings;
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
          schoolLevel: true,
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

  async update(id: number, adData: Partial<Ad>, outingData: Partial<Outing>): Promise<Outing> {
    try {
      console.log("on entre dans le try update");
  
      // Si adData contient un id, utilisez-le pour mettre à jour l'entité Ad liée
      if (adData && adData.id) {
        await this.adRepository.update(adData.id, adData);
      }
  
      // Mettre à jour l'entité Outing
      await this.outingRepository.update(id, outingData);
      console.log("update await");
  
      // Récupérer l'entité Outing mise à jour avec la relation info_ad
      return await this.outingRepository.findOne({
        where: { id },
        select:{
          id: true,
          info_ad:{
            title: true,
            description:true,
            city: true,
            picture:true
          },
          schoolLevel: true,
          start: true,
          end: true,
          price: true,
        },
        relations: {
          info_ad: true,
        },
      });
    } catch (err) {
      console.error("Erreur capturée dans le catch:", err);
      const message = err.message ? err.message : err;
      throw new Error(message);
    }
  }
  
}
