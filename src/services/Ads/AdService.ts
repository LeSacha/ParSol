import { contains } from "class-validator";
import { CreateAdDto } from "../../controllers/DTO/createAdDto";
import { AppDataSource } from "../../data-source";
import { Ad, adType } from "../../entities/ads/Ad";
import { Carpooling } from "../../entities/ads/Carpooling";
import { Outing } from "../../entities/ads/Outing";
import { Tutoring } from "../../entities/ads/Tutoring";


export class AdService {

    private adRepository = AppDataSource.getRepository(Ad)
    private outingRepository = AppDataSource.getRepository(Outing);
    private carpoolingRepository = AppDataSource.getRepository(Carpooling);
    private tutoringRepository = AppDataSource.getRepository(Tutoring);

    async create(body: CreateAdDto): Promise<Ad> {

        return await this.adRepository.save(this.adRepository.create(body))
    }

    async getAllAds(query: { title?: string; created_at?: Date; type?: adType }): Promise<Ad[]> {
        try {
            const created_at = query.created_at ? new Date(query.created_at) : undefined;

            const ads = await this.adRepository.find({
                where: {
                    title: query.title || undefined,
                    created_at: created_at || undefined,
                    type: query.type || undefined,
                },
            });

            return ads;
        } catch (error) {
            // Gérez les erreurs de manière appropriée
            throw error;
        }
    }

    async findAdById(id: number): Promise<Ad> {
        try {

            return await this.adRepository.findOne({
                where: {
                    id,                  
                },
                relations: {
                  comments: true,
                  user: true
              }
            })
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

    async update(id: number, body: CreateAdDto): Promise<Ad> {

        try {
            await this.adRepository.update(id, body);
            return this.adRepository.findOne({

                where: {
                    id,
                },
                select: {
                    id: true,
                },
            })

        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}
