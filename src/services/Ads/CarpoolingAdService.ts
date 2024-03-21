import { AppDataSource } from "../../data-source";
import { Carpooling } from "../../entities/ads/Carpooling";


export class CapoolingAdService {

    private carpoolingRepository = AppDataSource.getRepository(Carpooling)

    async create(body: any): Promise<Carpooling[]> {

        const carpooling = this.carpoolingRepository.create(body)
        await this.carpoolingRepository.save(carpooling)
        return carpooling;
    }

    async getAllCarpooling(body: any): Promise<Carpooling[]> {
        return await this.carpoolingRepository.find(body)
    }

    async findCarpoolingById(id: number): Promise<Partial<Carpooling>> {
        try {
            return await this.carpoolingRepository.findOneOrFail({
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

        await this.carpoolingRepository.delete(id)

    }

    async update(id: number, body: any): Promise<void> {

        try {
            await this.carpoolingRepository.findOneOrFail({
                where: {
                    id,
                },
            })
            await this.carpoolingRepository.update(id, body)
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}
