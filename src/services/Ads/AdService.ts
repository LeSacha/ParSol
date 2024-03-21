import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";


export class AdService {

    private adRepository = AppDataSource.getRepository(Ad)

    async create(body: any): Promise<Ad[]> {

        return await this.adRepository.save(this.adRepository.create(body))
    }

    async getAllAds(body: any): Promise<Ad[]> {
        return await this.adRepository.find(body)
    }

    async findAdById(id: number): Promise<Partial<Ad>> {
        try {
            return await this.adRepository.findOneOrFail({
                where: {
                    id,
                },
                select: {
                    id: true,
                    title: true,
                },
                relations: {
                    info_carpooling: true,
                    info_outing: true,
                    info_tutoring: true,
                }

            })
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }
    }

    async delete(id: number): Promise<void> {

        await this.adRepository.delete(id)

    }

    async update(id: number, body: any): Promise<void> {

        try {
            await this.adRepository.findOneOrFail({
                where: {
                    id,
                },
            })
            await this.adRepository.update(id, body)
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}