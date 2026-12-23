import { About } from "@/components/about";
import { BlogSection } from "@/components/blog-section";
import { ContactSection } from "@/components/contact-section";
import { Enterprise } from "@/components/enterprise";
import { Hero } from "@/components/hero";
import { LanguageCourses } from "@/components/language-courses";
import { LanguagesOffered } from "@/components/languages-offered";
import { SiteEntry } from "@/components/site-entry";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavigation } from "@/components/site-header";

export default function Home() {
  return (
    <SiteEntry>
      <SiteNavigation>
        <main id="main" className="scroll-mt-24">
          <Hero />
          <About />
          <Enterprise />
          <LanguageCourses />
          <LanguagesOffered />
          <BlogSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </SiteNavigation>
    </SiteEntry>
  );
}
