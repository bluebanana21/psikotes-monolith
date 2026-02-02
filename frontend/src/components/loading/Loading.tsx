import { useLoading } from "../../context/LoadingContext";

export default function Loading(props: any) {
  const { isLoading } = useLoading();
  if (!isLoading) return null;
  return (
    <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/40">
      <span className="loading loading-dots loading-lg text-primary" />
    </div>
  );
}
