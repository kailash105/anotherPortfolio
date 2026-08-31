import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Warm beige ambient glows */}
      <div className="absolute -top-[10%] -left-[10%] h-[35rem] w-[35rem] rounded-full bg-[#f3ede2]/80 blur-[100px]" />
      <div className="absolute top-[20%] right-[-5%] h-[30rem] w-[30rem] rounded-full bg-[#fee2e2]/50 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[20%] h-[32rem] w-[32rem] rounded-full bg-[#fef3c7]/60 blur-[100px]" />
    </div>
  );
}
