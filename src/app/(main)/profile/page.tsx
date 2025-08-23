'use client';

import { ProfileDisplay } from "@/components/profile/profile-display";

function ProfileContent() {
  return <ProfileDisplay />;
}

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <ProfileContent />
    </div>
  )
}
