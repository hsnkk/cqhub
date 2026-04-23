import { Section } from "@/components/ui/Section";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";

export async function StrengthGrid() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  const items = dict.home.strengthItems;
  return (
    <Section title={dict.home.strengthTitle} id="strength">
      <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
        {items.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-border bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
