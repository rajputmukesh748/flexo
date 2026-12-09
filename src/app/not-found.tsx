import { Button } from "@/components/ui/Button";
import { StatusScreen } from "@/components/ui/StatusScreen";

export default function NotFound() {
  return (
    <StatusScreen
      code="404"
      title="Page not found"
      description="The page you're looking for doesn't exist or has moved."
      actions={<Button href="/dashboard">Back to dashboard</Button>}
    />
  );
}
