import { ContactPage } from "@/features/contact";

export const metadata = { title: "Contact Us" };

export default function Page() {
  return (
    <>
      <h1 className="sr-only">Contact Us</h1>
      <ContactPage />
    </>
  );
}
