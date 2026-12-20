const defaultCompanies = ["Cloudflare", "Name.com", "DigiCert", "Datum.net", "Cloud 66"];

export default function IndustryParticipants({ companies = defaultCompanies, label = "Industry participants" }: { companies?: string[]; label?: string }) {
  return <ul className="cells participants" aria-label={label}>
    {companies.map((company) => <li key={company}>{company}</li>)}
  </ul>;
}
