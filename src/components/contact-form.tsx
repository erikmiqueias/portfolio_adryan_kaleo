import { LoaderIcon, Send } from "lucide-react";
import CustomButton from "./ui/custom-button";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "./ui/toast";
import axios from "axios";

const ContactForm = () => {
  const formSchema = z.object({
    fullName: z.string().min(1, {
      error: "Campo obrigatório!",
    }),
    description: z.string().min(1, {
      error: "Campo obrigatório!",
    }),
    email: z
      .email({
        error: "E-mail inválido!",
      })
      .min(1, {
        error: "Campo obrigatório!",
      }),
    eventType: z.string().min(1, {
      error: "Campo obrigatório!",
    }),
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      description: "",
      email: "",
      eventType: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const response = await axios.post("https://api.web3forms.com/submit", {
        access_key: import.meta.env.VITE_WEB3_FORM_API_KEY,
        ...data,
      });

      toast.add({
        title: "Sua proposta foi enviada!",
        description: `${new Intl.DateTimeFormat("pt-BR", {
          dateStyle: "short",
          timeStyle: "medium",
        }).format(new Date())}`,
        type: "success",
      });

      reset();

      if (!response.data.success) {
        throw new Error(response.data.message);
      }
    } catch (error) {
      toast.add({
        title: "Ocorreu um erro ao enviar o formulário!",
        type: "error",
      });
    }
  };

  return (
    <Card className="bg-primary contrast-95">
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 md:grid md:grid-cols-2 md:gap-5"
        >
          <Controller
            name="fullName"
            control={control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel
                  htmlFor={field.name}
                  className="text-secondary/80 text-xs tracking-wider uppercase"
                >
                  nome completo
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="Ex: Helena Ramos"
                  className="text-secondary cursor-target h-11 rounded-none border text-sm outline-none"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel
                  htmlFor={field.name}
                  className="text-secondary/80 text-xs tracking-wider uppercase"
                >
                  e-mail
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="example@gmail.com"
                  className="text-secondary cursor-target h-11 rounded-none border text-sm outline-none"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="eventType"
            control={control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel
                  className="text-secondary/80 text-xs tracking-wider uppercase"
                  htmlFor={field.name}
                >
                  tipo de evento
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="Formatura, Corrida ..."
                  className="text-secondary cursor-target h-11 rounded-none border text-sm outline-none"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="description"
            control={control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel
                  className="text-secondary/80 text-xs tracking-wider uppercase"
                  htmlFor={field.name}
                >
                  descrição
                </FieldLabel>
                <Textarea
                  {...field}
                  id={field.name}
                  placeholder="Adicione a descrição da sua ideia de projeto."
                  className="text-secondary cursor-target rounded-none text-sm outline-none"
                />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <div className="col-span-2">
            <CustomButton
              className="text-primary"
              variant="outline"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  ENVIANDO
                  <LoaderIcon className="animate-spin" />
                </>
              ) : (
                <>
                  ENVIAR PROPOSTA DE SESSÃO
                  <Send />{" "}
                </>
              )}
            </CustomButton>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
