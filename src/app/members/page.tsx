import { Section } from "@/components/ui/Section";
import { members } from "@/data/members";
import { buildMetadata } from "@/lib/seo";
import { getStaticPage } from "@/lib/site";

const page = getStaticPage("/members");
export const metadata = buildMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  noindex: page.noindex,
});

export default function Page() {
  return (
    <Section>
      <h1>{page.h1}</h1>
      {members.length === 0 ? (
        <p>The associations we belong to will be listed here once confirmed.</p>
      ) : (
        <table>
          <tbody>
            {members.map((member) => (
              <tr key={member.name}>
                <th scope="row">
                  {member.url ? (
                    <a href={member.url} target="_blank" rel="noopener noreferrer">{member.name}</a>
                  ) : member.name}
                </th>
                <td>{member.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Section>
  );
}
