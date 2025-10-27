import { Button } from "@/components/ui/button"

export function ActionButtons() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button className="bg-[#0A0A0A] text-[#E89B2C] hover:bg-[#1A1A1A] px-8 py-6 text-lg rounded-lg">
        Descarga ahora →
      </Button>
      <Button
        variant="outline"
        className="border-2 border-[#0A0A0A] text-[#0A0A0A] hover:bg-gray-100 px-8 py-6 text-lg rounded-lg bg-transparent"
      >
        Ver demostración
      </Button>
    </div>
  )
}
