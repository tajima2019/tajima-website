import { createFileRoute } from "@tanstack/react-router";
// import { Hero } from "../components/Hero";
import { Works } from "../components/Works";
import { About } from "../components/About";
import { Contact } from "../components/Contact";

export const Route = createFileRoute("/")({
  component: () => (
    <>
      {/* <Hero /> */}
      <Works />
      <About />
      <Contact />
    </>
  ),
});
