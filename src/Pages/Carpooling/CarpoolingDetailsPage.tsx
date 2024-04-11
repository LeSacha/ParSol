import { Button, Card, Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { getCarpoolingAdsById, getComments } from "../../services/api/carpooling";
import Comment from "../../components/Comment/Comment";
import CommentForm from "../../components/Comment/CommentForm";

export default function CarpoolingDetailsPage() {
    const navigate = useNavigate();
    const { id } = useParams();

    const { data, isSuccess } = useQuery({
        queryKey: ["carpooling", `id:${id}`],
        queryFn: () => getComments(17 || ""),
    });

    const ad = data?.datas;
    console.log("🚀 ~ CarpoolingDetailsPage ~ data:", data)

    //console.log(ad);

    return (
        <>
            {isSuccess && ad && (
                <Card className="overflow-auto">
                    <div className="flex flex-col p-4">
                        <div className="flex justify-between">
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">
                                    Heure de départ
                                </span>
                                <span className="text-lg font-semibold">
                                    {ad.info && ad.info.departure_time && (
                                        <span className="text-lg font-semibold">
                                            {ad.info.departure_time.toLocaleTimeString()}
                                        </span>
                                    )}
                                </span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">
                                    Places
                                </span>
                                <span className="text-lg font-semibold">
                                    {ad.info.space_available}
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-between mt-4">
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">
                                    Départ
                                </span>
                                <span className="text-lg font-semibold">
                                    {ad.info.place_departure}
                                </span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">
                                    Arrivée
                                </span>
                                <span className="text-lg font-semibold">
                                    {ad.info.place_arrival}
                                </span>
                            </div>
                        </div>

                        <div className="mt-4">
                            <span className="text-sm font-medium">
                                Description
                            </span>
                            <p className="text-base">{ad.description}</p>
                        </div>

                        <div className="flex items-center mt-4 justify-between">
                            <div className="flex gap-4 items-center">
                                <img
                                    src={ad.picture}
                                    alt="Avatar"
                                    className="h-10 w-10 rounded-full"
                                />
                                <span className="text-lg font-semibold">
                                    {ad.userName}
                                </span>
                            </div>
                            <div>
                                <Button
                                    // onClick={() => navigate(`/carpooling/#${ad.id}`)}
                                    onClick={() => navigate(`/carpooling/`)}
                                    className="px-4"
                                    size={"xl"}
                                >
                                    {" "}
                                    Retour
                                </Button>
                                <div></div>
                            </div>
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
                        ad.comments &&
                        ad.comments.map((comment, index) => {
                            return <Comment key={index} comment={comment} />;
                        })}
                </div>
            </div>
        </>
    );
}
