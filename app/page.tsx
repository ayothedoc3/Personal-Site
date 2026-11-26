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
      title: "60-Second Patient Inquiry Replies for Private Clinics | AIOS",
      description:
        "Every new patient inquiry gets a personal reply in under 60 seconds, in your clinic's voice, with your booking link. Done for you, from $750/month.",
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
