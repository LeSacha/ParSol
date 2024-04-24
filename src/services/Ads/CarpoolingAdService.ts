import { MoreThanOrEqual } from "typeorm";
import { CreateCarpoolingDto } from "../../controllers/DTO/createAdDto";
import { AppDataSource } from "../../data-source";
import { Ad } from "../../entities/ads/Ad";
import { Carpooling } from "../../entities/ads/Carpooling";
import { CarpoolingFilter, Coordinates } from "../../type";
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

    async getAllCarpooling(filter: CarpoolingFilter): Promise<Carpooling[]> {
        let closeDepartureCarpoolingList: Carpooling[] = [];
        let closeArrivalCarpoolingList: Carpooling[] = [];
        const carpoolingList = await this.carpoolingRepository.find({
            relations: { info_ad: { comments: true } },
            where: {
                departure_time:
                    filter.departure_time &&
                    MoreThanOrEqual(new Date(filter.departure_time)),
            },
            order: {
                departure_time: "asc",
            },
        });


        if (
            (!filter.place_departure ||
            filter.place_departure.name === "") &&(
            !filter.place_arrival ||
            filter.place_arrival.name === "")
        ) {
            return carpoolingList;
        }
        if (filter.place_departure && filter.place_departure.name != "") {
            console.log("ligne 37");
            closeDepartureCarpoolingList = carpoolingList.filter(
                (carpooling) => {
                    return this.isDistanceOk(
                        [
                            carpooling.departure_longitude,
                            carpooling.departure_latitude,
                        ],
                        [
                            filter.place_departure.longitude,
                            filter.place_departure.latitude,
                        ]
                    );
                }
            );
        }

        if (filter.place_arrival && filter.place_arrival.name != "") {
            console.log("ligne 55");
            closeArrivalCarpoolingList = carpoolingList.filter(
                (carpooling) => {
                    return this.isDistanceOk(
                        [
                            carpooling.arrival_longitude,
                            carpooling.arrival_latitude,
                        ],
                        [
                            filter.place_arrival.longitude,
                            filter.place_arrival.latitude,
                        ]
                    );
                }
            );
        }

        if (!filter.place_departure || filter.place_departure.name === "") {
            return closeArrivalCarpoolingList;
        }

        if (!filter.place_arrival || filter.place_arrival.name === "") {
            return closeDepartureCarpoolingList;
        }

        return closeDepartureCarpoolingList.filter(
            (carpooling) => {
                return this.isDistanceOk(
                    [
                        carpooling.arrival_longitude,
                        carpooling.arrival_latitude,
                    ],
                    [
                        filter.place_arrival.longitude,
                        filter.place_arrival.latitude,
                    ]
                );
            }
        );
    }    

    isDistanceOk(coordinates1: number[], coordinates2: number[]) {
        const CoordinateA = {
            latitude: coordinates1[1],
            longitude: coordinates1[0],
        }
        const CoordinateB = {
            latitude: coordinates2[1],
            longitude: coordinates2[0],
        }
        const degreesToRadians = (degrees: number) => {
            var radians = (degrees * Math.PI)/180;
            return radians;
        }
        
        const calcCoordsDistance = (starting: Coordinates, destination: Coordinates): number =>  {
            const startingLat = degreesToRadians(starting.latitude);
            const startingLong = degreesToRadians(starting.longitude);
            const destinationLat = degreesToRadians(destination.latitude);
            const destinationLong = degreesToRadians(destination.longitude);
        
            // Radius of the Earth in kilometers
            const radius: number = 6571;
        
            // Haversine equation
            const distanceInKilometers: number = Math.acos(Math.sin(startingLat) * Math.sin(destinationLat) +
            Math.cos(startingLat) * Math.cos(destinationLat) *
            Math.cos(startingLong - destinationLong)) * radius;
        
            return Math.floor(distanceInKilometers * 100) / 100;
        }

        const d= calcCoordsDistance(CoordinateA,CoordinateB)
        if (d < 20) {
            return true;
        } else {
            return false;
        }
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
