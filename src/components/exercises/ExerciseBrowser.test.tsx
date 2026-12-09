import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { exercises } from "@/data/exercises";
import { ExerciseBrowser } from "./ExerciseBrowser";

const cardLinks = () => screen.getAllByRole("link");

describe("ExerciseBrowser", () => {
  it("shows every exercise by default", () => {
    render(<ExerciseBrowser />);
    expect(cardLinks()).toHaveLength(exercises.length);
    expect(screen.getByText(`${exercises.length} exercises`)).toBeInTheDocument();
  });

  it("filters by search text", async () => {
    render(<ExerciseBrowser />);
    await userEvent.type(screen.getByLabelText("Search exercises"), "squat");
    expect(cardLinks()).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Barbell Back Squat" })).toBeInTheDocument();
  });

  it("filters by muscle group", async () => {
    render(<ExerciseBrowser />);
    await userEvent.click(screen.getByRole("button", { name: "Chest" }));
    const chest = exercises.filter((e) => e.muscle === "Chest");
    expect(cardLinks()).toHaveLength(chest.length);
  });

  it("combines filters", async () => {
    render(<ExerciseBrowser />);
    await userEvent.click(screen.getByRole("button", { name: "Chest" }));
    await userEvent.selectOptions(screen.getByLabelText("All levels"), "Beginner");
    const expected = exercises.filter((e) => e.muscle === "Chest" && e.difficulty === "Beginner");
    expect(cardLinks()).toHaveLength(expected.length);
  });

  it("shows an empty state and lets you clear the filters", async () => {
    render(<ExerciseBrowser />);
    await userEvent.type(screen.getByLabelText("Search exercises"), "zzzz");
    expect(screen.getByText("No exercises found")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(cardLinks()).toHaveLength(exercises.length);
  });
});
