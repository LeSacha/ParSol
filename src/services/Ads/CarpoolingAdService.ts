import { CreateCarpoolingDto } from "../../controllers/DTO/createAdDto";
import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Carpooling } from "../../entities/ads/Carpooling";
import { AdService } from "./AdService";

export class CapoolingAdService {
    private carpoolingRepository = AppDataSource.getRepository(Carpooling);
    private adService = new AdService();

    async create(body: CreateCarpoolingDto): Promise<Carpooling> {
        const ad = await this.adService.create(body);
        const carpooling = this.carpoolingRepository.create(body);
        carpooling.info_ad = ad;
        await this.carpoolingRepository.save(carpooling);
        return carpooling;
    }

    async getAllCarpooling(body: any): Promise<Carpooling[]> {
        return await this.carpoolingRepository.find({
            relations: { info_ad:{comments:true},                        
             },
        });
    }

    async findCarpoolingById(id: number): Promise<Partial<Carpooling>> {
        try {
            return await this.carpoolingRepository.findOneOrFail({
                where: {
                    id,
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

    async delete(id: number): Promise<void> {
        try {
            await this.carpoolingRepository.delete(id);
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message);
        }
    }

    async update(id: number, body: Partial<Carpooling>): Promise<Carpooling> {
        try {
            await this.carpoolingRepository.update(id, body);
            return this.carpoolingRepository.findOne({
                where: {
                    id,
                },
                select: {
                    id: true,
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
