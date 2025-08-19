"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateInitialResponse, type GenerateInitialResponseOutput } from '@/ai/flows/generate-initial-response';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from "@/hooks/use-toast";
import { Sparkles, X, BrainCircuit, Wand2 } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const formSchema = z.object({
  prompt: z.string().min(1, {
    message: "Por favor, introduce un prompt.",
  }),
});

function DateTimeDisplay() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = format(currentDateTime, "eeee, d 'de' MMMM 'de' yyyy", { locale: es });
  const formattedTime = format(currentDateTime, "h:mm:ss a");

  return (
    <div className="text-center mb-6 text-muted-foreground">
      <p className="text-lg">{formattedDate}</p>
      <p className="text-2xl font-bold text-foreground">{formattedTime}</p>
    </div>
  );
}

export function FridayClient() {
  const [response, setResponse] = useState<GenerateInitialResponseOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResponse(null);
    try {
      const result = await generateInitialResponse(values);
      setResponse(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Ocurrió un error",
        description: "No se pudo generar una respuesta. Por favor, inténtalo de nuevo.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function handleClear() {
    form.reset();
    setResponse(null);
  }

  return (
    <div className="w-full max-w-3xl mx-auto py-8 sm:py-12 px-4">
      <DateTimeDisplay />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="prompt"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Prompt</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Pregúntame lo que sea..."
                    className="resize-none text-base min-h-[120px] shadow-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Wand2 className="mr-2 h-4 w-4 animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generar
                </>
              )}
            </Button>
            <Button type="button" variant="outline" onClick={handleClear} disabled={isLoading} className="w-full sm:w-auto">
              <X className="mr-2 h-4 w-4" />
              Limpiar
            </Button>
          </div>
        </form>
      </Form>

      <div className="mt-8 sm:mt-12">
        {isLoading && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-muted-foreground">
                 <BrainCircuit className="h-6 w-6" />
                 Pensando...
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        )}
        {response && (
          <Card className="animate-in fade-in-50 duration-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="h-6 w-6 text-primary" />
                Respuesta
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-base leading-relaxed text-foreground/90">{response.response}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}