import { AppDataSource } from "../../data-source";
import { Outing } from "../../entities/ads/Outing";

export class OutingAdService {

    private outingRepository = AppDataSource.getRepository(Outing)

    async create(body: any): Promise<Outing[]> {

        const outing = this.outingRepository.create(body)
        await this.outingRepository.save(outing)
        return outing;
    }

    async getAllOutings(body: any): Promise<Outing[]> {
        return await this.outingRepository.find(body)
    }


    async findOutingById(id: number): Promise<Partial<Outing>> {
        try {
            return await this.outingRepository.findOneOrFail({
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

        await this.outingRepository.delete(id)

    }

    async update(id: number, body: any): Promise<void> {

        try {
            await this.outingRepository.findOneOrFail({
                where: {
                    id,
                },
            })
            await this.outingRepository.update(id, body)
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}