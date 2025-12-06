import { Button } from "@/components/common/Button";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Welcome</h1>
      <p className="text-gray-600">
        This is a clean React + Vite + TailwindCSS base code.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" loading>
          Loading
        </Button>
      </div>
    </div>
  )
}
