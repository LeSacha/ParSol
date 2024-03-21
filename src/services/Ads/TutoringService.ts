import { AppDataSource } from "../../data-source";
import { Tutoring } from "../../entities/ads/Tutoring";

export class TutoringAdService {

    private tutoringRepository = AppDataSource.getRepository(Tutoring)

    async create(body: any): Promise<Tutoring[]> {

        const tutoring = this.tutoringRepository.create(body)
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

        await this.tutoringRepository.delete(id)

    }

    async update(id: number, body: any): Promise<void> {

        try {
            await this.tutoringRepository.findOneOrFail({
                where: {
                    id,
                },
            })
            await this.tutoringRepository.update(id, body)
        } catch (err) {
            const message = err.message ? err.message : err;
            throw new Error(message)
        }

    }
}