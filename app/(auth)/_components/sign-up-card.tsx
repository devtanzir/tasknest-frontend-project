"use client"
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import DottedSeparator from "@/components/shared/dotted-separator";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { registerSchema } from "../_schema/schemas";
import { toast } from "sonner";


const SignUpCard = () => {

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof registerSchema>) => {
        toast.success(`Registration Done for ${values.name}`)
  };
  return (
    <>
      <Card className="w-full h-full md:w-[487px] border-none shadow-none">
        <CardHeader className="flex-col items-center justify-center text-center p-7">
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription>
            By signing up, you agree to our{" "}
            <Link href={"/privacy"}>
              <span className="text-blue-700">Privacy Policy</span>
            </Link>{" "}
            and{" "}
            <Link href={"/terms"}>
              <span className="text-blue-700">Terms and Conditions</span>
            </Link>
          </CardDescription>
        </CardHeader>
        <div className="px-7">
          <DottedSeparator />
        </div>
        <CardContent className="p-7">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                name="name"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        type="text"
                        placeholder="Enter your name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="email"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        placeholder="Enter email address"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="password"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Enter password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button disabled={false} size={"lg"} className="w-full">
                Register
              </Button>
            </form>
          </Form>
        </CardContent>
        <DottedSeparator />
        <CardContent className="p-7 flex flex-col gap-y-4">
          <Button
          onClick={() => {toast("Coming Soon!!")}}
            variant={"secondary"}
            size={"lg"}
            disabled={false}
            className="w-full"
          >
            {" "}
            <FcGoogle className="mr-2 size-5" /> Login with Google
          </Button>
          <Button
          onClick={() => {toast("Coming Soon!!")}}
            variant={"secondary"}
            size={"lg"}
            disabled={false}
            className="w-full"
          >
            {" "}
            <FaGithub className="mr-2 size-5" /> Login with Github
          </Button>
        </CardContent>
        <div className="px-7">
        <DottedSeparator />
        </div>
                <CardContent className="p-7 flex items-center justify-center">
                  <p>Already have an account? <Link className="text-blue-700" href={"/sign-in"}>Login</Link></p>
                </CardContent>
        
      </Card>
    </>
  );
};

export default SignUpCard;
