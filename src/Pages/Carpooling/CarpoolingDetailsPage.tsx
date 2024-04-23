import { Button, Card, Label, Modal, TextInput } from "flowbite-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { getCarpoolingAdsById, getComments } from "../../services/api/carpooling";
import Comment from "../../components/Comment/Comment";
import CommentForm from "../../components/Comment/CommentForm";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { CarpoolingWithDates } from "./types";

export default function CarpoolingDetailsPage() {
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);
  const { id } = useParams();

  const { data, isSuccess } = useQuery({
    queryKey: ["carpooling", `id:${id}`],
    queryFn: () => getCarpoolingAdsById(id || ""),
  });

  const ad:CarpoolingWithDates = data?.data;

  //console.log(ad);

  return (
    <>
      {isSuccess && ad && (
        <Card className="overflow-auto">
          <div className="flex flex-col p-4">
            <div className="flex justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-medium">Heure de départ</span>
                <span className="text-lg font-semibold">
                  {ad && ad.departure_time && (
                    <span className="text-lg font-semibold">
                      {ad.departure_time.toLocaleTimeString()}
                    </span>
                  )}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Places</span>
                <span className="text-lg font-semibold">
                  {ad.space_available}
                </span>
              </div>
            </div>

            <div className="flex justify-between mt-4">
              <div className="flex flex-col">
                <span className="text-sm font-medium">Départ</span>
                <span className="text-lg font-semibold">
                  {ad.departure_place}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Arrivée</span>
                <span className="text-lg font-semibold">
                  {ad.arrival_place}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <span className="text-sm font-medium">Description</span>
              <p className="text-base">{ad.info_ad.description}</p>
            </div>

            <div className="flex items-center mt-4 gap-4">
                <img
                  src={ad.info_ad.picture}
                  alt="Avatar"
                  className="h-10 w-10 rounded-full"
                />
                <span className="text-lg font-semibold">
                  {/* {ad.userName} */}
                  {`username${ad.infoAdId}`}
                  </span>             
            </div>
            <div className="flex justify-between mt-4 gap-4">
                <Button
                  // onClick={() => navigate(`/carpooling/#${ad.id}`)}
                  onClick={() => navigate(`/carpooling/`)}
                  className="px-4 w-full"
                  gradientMonochrome="info"
                  size={"xl"}
                >
                  {" "}
                  Retour
                </Button>

                {1  //à modifier 
                // ad.userId ==
                //   "d605f973-ecb4-466d-ae3e-47fdbeb57f5e" 
                  && (
                  <>
                    <Button
                      onClick={() => setOpenModal(true)}
                      gradientMonochrome="info"
                      className="w-full"
                    >
                      Supprimer
                    </Button>
                    <Modal
                      show={openModal}
                      size="md"
                      onClose={() => setOpenModal(false)}
                      popup
                    >
                      <Modal.Header />
                      <Modal.Body>
                        <div className="text-center">
                          <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                          <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                            Supprimer l'annonce, Êtes vous sure?
                          </h3>
                          <div className="flex justify-center gap-4">
                            <Button
                              color="failure"
                              onClick={() => setOpenModal(false)}
                            >
                              {"Yes, I'm sure"}
                            </Button>
                            <Button
                              color="gray"
                              onClick={() => setOpenModal(false)}
                            >
                              No, cancel
                            </Button>
                          </div>
                        </div>
                      </Modal.Body>
                    </Modal>
                  </>
                )}
              </div>
          </div>
        </Card>
      )}
      <div className="bg-gray-200 pb-4">
        <div className="font-bold text-xl w-full bg-blue-950 p-2 text-center text-white">
          Commentaire(s)
        </div>
        {id && <CommentForm adsId={id}></CommentForm>}
        <div className="flex flex-col max-w-md mx-auto gap-2 mt-4 md:min-w-full md:mx-0">
          {ad &&
            ad.info_ad.comments &&
            ad.info_ad.comments.map((comment, index) => {
              return <Comment key={index} comment={comment} />;
            })}
        </div>
      </div>
    </>
  );
}
