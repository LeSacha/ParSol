import { useQuery } from "@tanstack/react-query";
import { getCommentsByAdId } from "../../services/api/carpooling";

export default function Comments(props:{AdsId:string}) {
    
    const {AdsId} = props; 

    const { data, isSuccess } = useQuery({
        queryKey: ["comments", `id:${AdsId}`],
        queryFn: () => getCommentsByAdId(AdsId || ""),
    });

    return (
        <>
        {data?.datas.map((comment)=> 
        <div>{comment.message}</div>
        )}
        </>

    );
  }