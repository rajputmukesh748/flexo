import type { Metadata } from "next";
import { SettingsView } from "@/components/settings/SettingsView";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <PageHeading title="Settings" description="Manage your account and preferences." />
      <SettingsView />
    </>
  );
}
