import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Button, Label, TextInput, Textarea } from "flowbite-react";
import { postComment } from '../../services/api/carpooling';
import { AdsComment } from '../../Pages/Carpooling/types';

export default function CommentForm(props: { adsId: string }) {
    const { adsId } = props;
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data:any) => { //A MODIFIER, pas de ANY 
            console.log(data)
            // FONCTION POST
            postComment(adsId,"fefe",data); //fonction a update pour poster un comment dans faker 
            // RESET FORMULAIRE 
            reset();
        } 

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex m-auto p-4">
            <Textarea
                id="comment"
                placeholder="Posez une question..."
                required
                rows={4}
                {...register('comment')}
            />
            <Button type="submit"> Envoyer </Button>
        </form>
    );
}
