import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProfileForm } from "./ProfileForm";

describe("ProfileForm daily targets", () => {
  it("shows targets from the saved profile", () => {
    render(<ProfileForm />);
    expect(screen.getByText("2,976")).toBeInTheDocument();
    expect(screen.getByText(/Maintenance is 2,706 kcal/)).toBeInTheDocument();
  });

  it("recalculates when weight changes", async () => {
    render(<ProfileForm />);
    const weight = screen.getByLabelText("Weight (kg)");
    await userEvent.clear(weight);
    await userEvent.type(weight, "90");
    expect(screen.getByText("3,201")).toBeInTheDocument();
  });

  it("recalculates when the goal changes", async () => {
    render(<ProfileForm />);
    await userEvent.selectOptions(screen.getByLabelText("Fitness goal"), "fat_loss");
    expect(screen.getByText(/This target is a 20% deficit/)).toBeInTheDocument();
  });

  it("asks for realistic values instead of showing nonsense", async () => {
    render(<ProfileForm />);
    await userEvent.clear(screen.getByLabelText("Age"));
    expect(screen.getByText(/Enter a realistic age/)).toBeInTheDocument();
    expect(screen.queryByText("kcal")).not.toBeInTheDocument();
  });

  it("confirms when the profile is saved", async () => {
    render(<ProfileForm />);
    await userEvent.click(screen.getByRole("button", { name: "Save profile" }));
    expect(screen.getByRole("status")).toHaveTextContent("Profile saved");
  });
});
