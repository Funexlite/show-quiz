// A panel with rows of twinkling bulbs along the top and bottom
export default function Marquee({ children, className = "" }) {
  return (
    <div className={`relative rounded-3xl bg-stage-2 px-5 py-8 sm:px-8 ${className}`}>
      <div className="bulbs absolute inset-x-6 top-2 h-2" />
      <div className="bulbs absolute inset-x-6 bottom-2 h-2" style={{ animationDelay: "0.8s" }} />
      {children}
    </div>
  );
}