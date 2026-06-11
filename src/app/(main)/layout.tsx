import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

// ============================================
// Main Layout — includes global navigation header and footer
// ============================================

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
