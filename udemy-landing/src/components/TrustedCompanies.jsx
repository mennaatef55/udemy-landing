import { companies } from "../data/companies";


export default function TrustedCompanies() {
return (
<section style={{ padding: "40px",  background: "#dfdedeff", textAlign: "center" }}>
<h2>Trusted by companies worldwide</h2>
<div style={{
  display: "flex",
  gap: "40px",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px 0",
  filter: "grayscale(100%)",
  opacity: 0.7,

}}>
  {companies.map((c) => (
    <img key={c.id} src={c.logo} alt={c.name} style={{ height: "40px" }} />
  ))}
</div>

</section>
);
}
