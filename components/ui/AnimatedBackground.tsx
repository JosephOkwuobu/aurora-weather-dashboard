"use client";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      {/* Main gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#081C15] via-[#163328] to-[#0B1F17]" />

      {/* Top glow */}
      <div
        className="
          absolute
          -top-40
          -left-40
          h-[500px]
          w-[500px]
          rounded-full
          bg-green-500/10
          blur-[120px]
          animate-pulse
        "
      />

      {/* Bottom glow */}
      <div
        className="
          absolute
          -bottom-40
          -right-40
          h-[500px]
          w-[500px]
          rounded-full
          bg-emerald-400/10
          blur-[120px]
          animate-pulse
        "
      />
    </div>
  );
}