import CodeExample from "@/components/Shared/Pages/Home/CodeExample";
import Features from "@/components/Shared/Pages/Home/Features";
import Hero from "@/components/Shared/Pages/Home/Hero";
import Installation from "@/components/Shared/Pages/Home/Installation";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <CodeExample />
      <Features />
      <Installation />
    </div>
  );
}
