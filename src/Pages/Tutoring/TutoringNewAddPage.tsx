import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import FormTutoring from "../../components/Form/FormTutoring";

export default function TutoringAddPage() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

  return (
    <>
      <h1 className="text-3xl ">Créer un soutien</h1>
      <FormTutoring  navigate={navigate} register={register} handleSubmit={handleSubmit} errors={errors} />
    </>
  );
}

