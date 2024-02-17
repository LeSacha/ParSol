import { useQuery } from "@tanstack/react-query";
import { AdsCommentWithDates } from "../../Pages/Carpooling/types";

export default function Comments(props:{comment:AdsCommentWithDates}) {
    
    const {comment} = props; 

    return (
        <>
        
        <div style={{backgroundColor:"red"}}>{comment.message}</div>
        
        </>

    );
  }