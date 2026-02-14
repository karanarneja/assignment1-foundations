import CounterCard from "../../components/CounterCard";

export default function CounterPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">
        Counter Page
      </h1>

      <CounterCard start={0} />
    </div>
  );
}
