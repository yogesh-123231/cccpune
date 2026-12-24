import PageTitle from "@/shared/components/ui/PageTitle";
import LoginForm from "./components/LoginForm";

export function AccountPage({ lost = false }) {
  return (
    <main>
      <PageTitle title="My account" />
      <div className="mx-auto max-w-[470px] px-4 py-16"><LoginForm lost={lost} /></div>
    </main>
  );
}
