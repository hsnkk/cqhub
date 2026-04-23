import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";

export async function ServicePreview() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  const cards = dict.home.servicesPreviewCards;
  return (
    <Section
      title={dict.home.servicesPreviewTitle}
      eyebrow={dict.home.servicesPreviewEyebrow}
      id="services-preview"
    >
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Card
            key={c.id}
            title={c.title}
            subTitle={c.subTitle}
            description={c.description}
            href={c.href}
          />
        ))}
      </div>
    </Section>
  );
}
