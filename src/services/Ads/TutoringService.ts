import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Tutoring } from "../../entities/ads/Tutoring";
import { AdService } from "./AdService";

export class TutoringAdService {

    private tutoringRepository = AppDataSource.getRepository(Tutoring)
    private adService = new AdService();

    async create(body: any): Promise<Tutoring> {

        const ad = await this.adService.create(body) as unknown as Ad
        const tutoring = await this.tutoringRepository.create(body) as unknown as Tutoring
        tutoring.info_ad = ad
        await this.tutoringRepository.save(tutoring)
        return tutoring;
    }

    async getAllTutorings(body: any): Promise<Tutoring[]> {
        return await this.tutoringRepository.find(body)
    }


    async findTutoringById(id: number): Promise<Partial<Tutoring>> {
        try {
            return await this.tutoringRepository.findOneOrFail({
                where: {
                    id,
                },
                select: {
                    id: true,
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

    async delete(id: number): Promise<void> {

        const tutoring = await this.tutoringRepository.delete(id)

    }

    async update(id: number, body: Partial<Tutoring>): Promise<Tutoring> {

        try {
            await this.tutoringRepository.update(id, body);
            return this.tutoringRepository.findOne({

                where: {
                    id,
                },
                select: {
                    id: true,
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