import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { LocaleProvider } from "@/lib/i18n";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LocaleProvider>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </LocaleProvider>
  );
}
