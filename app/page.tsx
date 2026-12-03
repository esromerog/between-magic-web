import { redirect } from "next/navigation";

// Players arrive through a QR code (/bommo/[id]); there is no home screen.
export default function Home() {
  redirect("/collection");
}
