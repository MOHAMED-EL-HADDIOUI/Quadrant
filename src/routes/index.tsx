import { createFileRoute } from "@tanstack/react-router";
import { BootLoader } from "@/components/boot-loader";
import { Exhibit } from "@/components/exhibit";

function Home() {
  return (
    <>
      <Exhibit />
      <BootLoader />
    </>
  );
}

export const Route = createFileRoute("/")({ component: Home });
