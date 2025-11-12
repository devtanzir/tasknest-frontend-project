import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <div className="bg-amber-700">
      Hello world
      <Button variant={"destructive"} size={"lg"}>
        Client
      </Button>
    </div>
  );
}
