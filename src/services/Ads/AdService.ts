import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";

export class AdService {
  private AdRepository = AppDataSource.getRepository(Ad);

  async create(body: any): Promise<Ad[]> {
    const ad = this.AdRepository.create(body);
    await this.AdRepository.save(ad);
    return ad;
  }

  async findById(id: number): Promise<Ad[]> {
    try {
      return await this.AdRepository.find({
        where: {
          id,
        },
        relations: {
          comments: true,
        },
        select: {
          id: true,
          comments: {
            message: true,
            id: true
          },
        },
      });
    } catch (error) {
      const message = error.message ? error.message : error;
      throw new Error(message);
    }
  }

  async deleteById(id: number): Promise<void> {
    try {
     await this.AdRepository.delete(id);
    } catch (error) {
      const message = error.message ? error.message : error;
      throw new Error(message);
    }
  }
}
