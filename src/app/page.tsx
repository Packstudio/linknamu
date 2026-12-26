import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-7 py-16 sm:px-6">
      <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      <ul className="mt-12 flex flex-col gap-5">
        {profile.links.map((link) => (
          <li key={link.url}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
