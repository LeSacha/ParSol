import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Carpooling } from "../../entities/ads/Carpooling";
import { Outing } from "../../entities/ads/Outing";
import { Tutoring } from "../../entities/ads/Tutoring";


export class AdService {

    private adRepository = AppDataSource.getRepository(Ad)
    private outingRepository = AppDataSource.getRepository(Outing);
    private carpoolingRepository = AppDataSource.getRepository(Carpooling);
    private tutoringRepository = AppDataSource.getRepository(Tutoring);

    async create(body: any): Promise<Ad[]> {

        return await this.adRepository.save(this.adRepository.create(body))
    }

    async getAllAds(body: any): Promise<Ad[]> {
        return await this.adRepository.find(body)
    }

    async findAdById(id: number): Promise<Partial<Ad[]>> {
        try {

            const ad = await this.adRepository.find({
                where: {
                    id,
                },
                relations: {
                  comments: true,
                  user: true
              }
            })
            console.log(ad)
            return ad
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }
    }

    async adDelete(id: number): Promise<void> {

        await this.adRepository.delete(id)

    }

    async outingAdDelete(id: number): Promise<void> {

        await this.outingRepository.delete({ info_ad: { id } })
        await this.adRepository.delete(id)

    }

    async carpoolingAdDelete(id: number): Promise<void> {

        await this.carpoolingRepository.delete({ info_ad: { id } })
        await this.adRepository.delete(id)

    }

    async tutoringAdDelete(id: number): Promise<void> {

        await this.tutoringRepository.delete({ info_ad: { id } })
        await this.adRepository.delete(id)

    }

    async update(id: number, body: any): Promise<Ad> {

        try {
            await this.adRepository.update(id, body);
            return this.adRepository.findOne({

                where: {
                    id,
                },
                select: {
                    id: true,
                },
                /*relations: {
                    info_carpooling: true,
                    info_tutoring: true,
                    info_outing: true,
                }*/
            })

        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}
