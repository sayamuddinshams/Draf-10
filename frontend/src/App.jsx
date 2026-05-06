import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function App() {
  return (
    <div className="p-10">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Rental Platform</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="mb-4">
            Welcome to the FYP rental system.
          </p>

          <Button>Explore Properties</Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default App