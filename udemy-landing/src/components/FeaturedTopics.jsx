import { topics } from "../data/topics";


export default function FeaturedTopics() {
return (
<section style={{ padding: "40px" }}>
<h2>Featured topics by category</h2>
<ul>
{topics.map((t) => (
<li key={t.id}>
{t.name} — {t.learners} learners
</li>
))}
</ul>
</section>
);
}