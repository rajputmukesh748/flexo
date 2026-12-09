import { Button } from "@/components/ui/Button";
import { StatusScreen } from "@/components/ui/StatusScreen";

// Shown inside the app shell when a page calls notFound(), such as an unknown exercise or plan.
export default function AppNotFound() {
  return (
    <StatusScreen
      code="404"
      title="We couldn't find that"
      description="This exercise or plan doesn't exist, or it may have been removed."
      actions={
        <>
          <Button href="/exercises">Browse exercises</Button>
          <Button href="/workouts" variant="secondary">
            Workout plans
          </Button>
        </>
      }
    />
  );
}
