export default function ImageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full h-40 bg-gray-200 rounded-lg">
      {children}
    </div>
  )
}