"use client";

import { useState } from 'react';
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

const formSchema = z.object({
  prompt: z.string().min(1, {
    message: "Please enter a prompt.",
  }),
});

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
        title: "An error occurred",
        description: "Failed to generate a response. Please try again.",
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
                    placeholder="Ask me anything... for example, 'What is the capital of France?'"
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
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate
                </>
              )}
            </Button>
            <Button type="button" variant="outline" onClick={handleClear} disabled={isLoading} className="w-full sm:w-auto">
              <X className="mr-2 h-4 w-4" />
              Clear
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
                 Thinking...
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
                Response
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
