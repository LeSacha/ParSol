import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Outing } from "../../entities/ads/Outing";
import { AdService } from "./AdService";

export class OutingAdService {

    private outingRepository = AppDataSource.getRepository(Outing)
    private adService = new AdService();
    private adRepository = AppDataSource.getRepository(Ad)


    async create(body: any): Promise<Outing> {

        const ad = await this.adService.create(body) as unknown as Ad
        const outing = await this.outingRepository.create(body) as unknown as Outing
        outing.info_ad = ad
        //ad.info_outing = outing
        await this.outingRepository.save(outing)
        return outing;
    }

    async delete(id: number): Promise<void> {

        await this.outingRepository.delete(id)

    }

    async getAllOutings(body: any): Promise<Outing[]> {
        return await this.outingRepository.find(body)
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
                    end: true
                },
                relations: {
                    info_ad: true,
                }

            })
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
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
                    end: true
                },
                relations: {
                    info_ad: true,
                }

            })

        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}