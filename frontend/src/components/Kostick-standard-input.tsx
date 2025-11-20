interface KostickStandardInputProps {
  title: string;
  aspect: number;
  setAspect: (value: number) => void;
}

export default function KostickStandardInput({
  title,
  aspect,
  setAspect,
}: KostickStandardInputProps) {
  return (
    <div className="w-full p-5">
      <h3 className="font-semibold mb-4 text-sm">
        Nilai standar {title}
      </h3>

      <div className="flex justify-between text-xs font-medium px-1 mb-1">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </div>


      <input
        type="range"
        min={0}
        max={9}
        value={aspect}
        onChange={(e) => setAspect(Number(e.target.value))}
        className="range w-full   [--range-bg:#D5AFC7]  [--range-thumb:#D5AFC7] [--range-thumb-size:16px]  [--range-fill:0]"
        
      />
    </div>
  );
}
