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
      title: "Managed AI Employees for Business Owners | AIOS",
      description:
        "AIOS gives business owners AI employees that arrive hired, trained and managed. Every new lead answered in under 60 seconds, live 24 to 36 hours after kickoff.",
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
