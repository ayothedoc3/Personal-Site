import { getSiteKey } from "@/lib/site.server"
import { buildMetadata } from "@/lib/seo"
import AiosHome from "@/components/aios/aios-home"
import { HealthcareHome } from "@/components/healthcare/healthcare-home"

export async function generateMetadata() {
  const key = await getSiteKey()
  if (key === "aios") {
    return buildMetadata({
      site: "aios",
      path: "/",
      title: "Turn Old Patient Inquiries into Booked Consultations | AIOS",
      description:
        "A 14-day reactivation campaign to the people who asked and never booked, in your clinic's voice. No setup fee, no monthly fee. You pay only per booked consultation.",
    })
  }
  return buildMetadata({
    site: "healthcare",
    path: "/",
    title: "Healthcare AI Consulting and Implementation | Ayothedoc",
    description:
      "Ayothedoc helps healthtech teams and healthcare organisations choose, design, prototype and implement practical AI systems for real workflows.",
  })
}

export default async function Page() {
  const key = await getSiteKey()
  return key === "aios" ? <AiosHome /> : <HealthcareHome />
}
