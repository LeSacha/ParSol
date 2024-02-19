import { Card } from "flowbite-react";
import { AdsCommentWithDates } from "../../Pages/Carpooling/types";

export default function Comment(props: { comment: AdsCommentWithDates }) {
    const { comment } = props;

    return (
        <Card className="">
            <div className="flex gap-2 mb-4">
                <img
                    src={comment.userPicture}
                    alt="Avatar"
                    className="h-8 w-8 rounded-full mt-4" //marge à revoir 
                />
                <div className="flex flex-col">
                    <span className="text-gray-500">
                        {comment.created_at.toLocaleDateString()}
                    </span>
                    <span className="text-gray-800 font-semibold">
                        {comment.userName}
                    </span>
                    <span>{comment.message}</span>
                </div>
            </div>
        </Card>
    );
}
