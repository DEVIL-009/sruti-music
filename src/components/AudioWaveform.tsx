const barHeights = [
  26, 42, 34, 62, 44, 75, 38, 56, 30, 68, 46, 80, 36, 58, 42, 70, 32, 52,
];

export function AudioWaveform() {
  return (
    <div className="audio-waveform" aria-hidden="true" data-reveal data-motion-active>
      {barHeights.map((height, index) => (
        <span key={index} style={{ height: `${height}%`, animationDelay: `${(index % 7) * -0.19}s` }} />
      ))}
    </div>
  );
}
