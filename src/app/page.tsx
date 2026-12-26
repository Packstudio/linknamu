import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-16">
      <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      <ul className="mt-10 flex flex-col gap-4">
        {profile.links.map((link) => (
          <li key={link.url}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
