export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-2xl font-bold mb-4">
      {children}
    </h2>
  )
}