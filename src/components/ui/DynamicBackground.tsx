"use client"

export default function DynamicBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-[#020202]">
      <div 
        className="animate-orb-1 absolute top-[-10%] right-[-5%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full bg-[#0044ff] blur-[150px]" 
      />
      <div 
        className="animate-orb-2 absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full bg-[#0022aa] blur-[140px]" 
      />
      <div 
        className="animate-orb-3 absolute top-[20%] left-[10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-[#1a5cff] blur-[120px]" 
      />
    </div>
  )
}
