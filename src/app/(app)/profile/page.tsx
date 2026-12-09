import type { Metadata } from "next";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { PageHeading } from "@/components/ui/PageHeading";

export const metadata: Metadata = { title: "My Profile" };

export default function ProfilePage() {
  return (
    <>
      <PageHeading title="My Profile" description="Your goals and training setup help personalise suggestions." />
      <ProfileForm />
    </>
  );
}
