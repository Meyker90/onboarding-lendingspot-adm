"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import Logo from "@/assets/logo";

const formSchema = z.object({
  email: z.string().trim().email({ message: "Must be a valid email" }),
  password: z
    .string()
    .trim()
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(32, { message: "Password cannot exceed 32 characters" }),
});

function Login() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/login`, {
      method: "POST",
      body: JSON.stringify(values),
    })
      .then((res) => res.json())
      .then((data) => console.log(data));
  }

  return (
    <section className="flex flex-col items-center justify-center h-[80dvh]">
      <article className="flex flex-col gap-8 min-w-[370px]">
       <Logo />
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Login
          </h1>
          <p className="text-muted-foreground">
            Fill in the fields with your data to login
          </p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      className="select-none"
                      placeholder="mike@gmail.com"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Insert your email to login
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      className="select-text"
                      placeholder="miketenexample"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    <Link href="/recovery">
                      <Button className="px-0" type="button" variant="link">
                        Forgot your password?
                      </Button>
                    </Link>
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-5">
              <Button type="submit">Send</Button>
              <Link href="/signup">
                <Button variant={"link"} type="button">
                  Sign up
                </Button>
              </Link>
            </div>
          </form>
        </Form>
      </article>
    </section>
  );
}

export default Login;
