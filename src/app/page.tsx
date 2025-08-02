import Counter from "@/components/Counter";
import Clock from "@/components/Clock";

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen flex-row gap-4 ">
      <Counter />
      <Clock />
    </div>
  );
}
