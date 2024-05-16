import { Outing, outingLevel, priceOuting } from "../../entities/ads/Outing";
import { Request, Response } from "express";
import { OutingAdService } from "../../services/Ads/OutingAdService";
import { CreateAdDto, CreateOutingDto } from "../DTO/createAdDto";
import { plainToClass } from "class-transformer";
import { validateOrReject } from "class-validator";
import { RequestwithUser } from "../../type";

export class OutingController {
  private outingadService = new OutingAdService();

  async createOuting(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ data: { outing: Outing }; message: string }> {
    const createOutingDTO = plainToClass(CreateOutingDto, req.body);

    await validateOrReject(createOutingDTO).catch((errors) => {
      console.log("Promise rejected (validation failed). Errors: ", errors);
      throw new Error(JSON.stringify(errors));
    });

    const outing: Outing = await this.outingadService.create(createOutingDTO);

    return { data: { outing }, message: "nouveau annonce ajoutée" };
  }

  async getAllOutings(
    req: RequestwithUser,
    res: Response,
    next: Function
  ): Promise<{ outing: Outing[]; message: string }> {
    try {
      //  const userId = req.user.id
      const { schoolLevel, start, price } = req.query;
      console.log(
        "🚀 ~ OutingController ~ getAllOutings ~ req.query:",
        req.query
      );
      console.log(
        "🚀 ~ OutingController ~ getAllOutings ~ { schoolLevel, start, price }:",
        { schoolLevel, start, price }
      );

      const outings: Outing[] = await this.outingadService.getAllOutings(
        req.query
      );

      return { outing: outings, message: "Les annonces sont récupérées" };
    } catch (error) {
      console.log(error);
      res.send(error.message);
    }
  }

  async getMyOutings(
    req: RequestwithUser,
    res: Response,
    next: Function
  ): Promise<{ outing: Outing[]; message: string }> {
    try {
      const userId = req.user.id;
      console.log("🚀 ~ OutingController ~ getMyOutings ~ userId:", userId);
      const outings: Outing[] = await this.outingadService.getMyOutings(userId);
      console.log("🚀 ~ OutingController ~ getMyOutings ~ outings:", outings);

      return { outing: outings, message: "Les sorties sont récupérées" };
    } catch (error) {
      console.log(error);
      res.send(error.message);
    }
  }

  async findOutingById(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ data: { ad: Partial<Outing> }; date: Date; message: string }> {
    try {
      const ad = await this.outingadService.findOutingById(+req.params.id);
      if (!ad || ad === undefined) {
        throw new Error("Pas d'annonce à cet id");
      }
      return {
        data: { ad },
        date: new Date(),
        message: "l'annonce' a été trouvée",
      };
    } catch (err) {
      res.send(err.message);
    }
  }

  async OutingDelete(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ message: string }> {
    try {
      let ad = await this.outingadService.findOutingById(+req.params.id);

      if (!ad) {
        return { message: "Pas d'annonce avec l'id " + req.params.id };
      }

      await this.outingadService.delete(+req.params.id);
      return { message: "L'annonce a été supprimée" };
    } catch (error) {
      return { message: error.message };
    }
  }

  async OutingUpdate(
    req: Request,
    res: Response,
    next: Function
  ): Promise<{ data: { ad: Partial<Outing> }; message: string }> {
    try {
      console.log("on entre dans le try");
      const id = +req.params.id;

      const adData = req.body.info_ad;
      const outingData = req.body;
      if (isNaN(id)) {
        throw new Error("L'ID fourni n'est pas un nombre valide.");
      }

      if (!adData || !outingData) {
        throw new Error(
          "Les données nécessaires pour la mise à jour ne sont pas complètes."
        );
      }

      console.log("on passe ligne 2");
      await this.outingadService.update(id, adData, outingData);
      console.log("on passe ligne3");

      console.log("🚀 ~ OutingController ~ req.body:", req.body);
      const ad = await this.outingadService.findOutingById(id);
      console.log("🚀 ~ OutingController ~ ad:", ad);
      return { data: { ad }, message: "l'annonce a été modifiée" };
    } catch (err) {
      console.error("Erreur capturée dans le catch:", err);
      res.status(500).send({ error: err.message });
    }
  }
}
