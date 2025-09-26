interface InputSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}

export function InputSlider({ label, value, onChange, min, max, step }: InputSliderProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-primary">
        {label}: {value}W
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
      />
      <div className="flex justify-between text-xs text-muted">
        <span>{min}W</span>
        <span>{max}W</span>
      </div>
    </div>
  );
}

