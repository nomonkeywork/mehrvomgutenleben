import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Anmelden", robots: { index: false } };

export default function Login() {
  return (
    <main className="bg-base-200 px-6 pb-24 pt-36 md:pt-44">
      <div className="mx-auto max-w-md rounded-box bg-base-100 p-8 shadow-sm md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Redaktion</p>
        <h1 className="mt-2 text-4xl">Anmelden</h1>
        <p className="mt-3 text-base-content/70">Melde dich an, um Texte und Bilder der Website zu bearbeiten.</p>
        {/* useSearchParams (redirect target) needs a Suspense boundary */}
        <Suspense fallback={<div className="mt-8 h-64" />}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
