"use client"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useEffect } from "react"

const formSchema = z.object({
  zipcode: z
    .string()
    .min(5, {
      message: "Zipcode must be at least 5 characters.",
    })
    .max(10, {
      message: "Zipcode must not be longer than 10 characters.",
    }),
})

interface ZipcodeFormProps {
  onSubmit: (zipcode: string) => void
  isLoading: boolean
  savedZipcode?: string
}

export function ZipcodeForm({ onSubmit, isLoading, savedZipcode }: ZipcodeFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      zipcode: savedZipcode || "",
    },
  })

  // Update form value when savedZipcode changes
  useEffect(() => {
    if (savedZipcode) {
      form.setValue("zipcode", savedZipcode)
    }
  }, [savedZipcode, form])

  function handleSubmit(values: z.infer<typeof formSchema>) {
    onSubmit(values.zipcode)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="zipcode"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div className="flex space-x-2">
                  <Input placeholder="Enter zipcode..." {...field} disabled={isLoading} />
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading
                      </>
                    ) : (
                      "Get Zmanim"
                    )}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
