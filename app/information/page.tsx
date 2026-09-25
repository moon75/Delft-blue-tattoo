import { redirect } from "next/navigation";

// "Information" is a menu group only; its content lives on the sub-pages.
export default function InformationPage() {
  redirect("/information/book");
}
