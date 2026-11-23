export default function DetailCard({ children, className = "" }) {
  return <article className={`result-card ${className}`}>{children}</article>;
}
