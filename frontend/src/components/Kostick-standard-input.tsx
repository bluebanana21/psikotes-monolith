interface KostickStandardInputProps {
  title: string;
  aspect: number;
  setAspect: (value: number) => void;
}

export default function KostickStandardInput({
  title,
  aspect,
  setAspect
}: KostickStandardInputProps) {
  return (
    <div className="w-full text-center">
      <h3 className="">Nilai standar {title}</h3>
      <input
        type="number"
        placeholder="Input Min number"
        value={aspect}
        onChange={(e) => setAspect(e.target.valueAsNumber)}
        min={1}
        max={9}
        defaultValue={2}
        className="input input-bordered w-full"
      />
    </div>
  )
}
