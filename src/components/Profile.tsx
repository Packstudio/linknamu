import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        loading="eager"
        unoptimized
        className="size-32 rounded-full object-cover shadow-[0_2px_6px_rgb(120_60_30/0.14),0_18px_36px_-10px_rgb(120_60_30/0.4)] ring-4 ring-white/80"
      />
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-balance break-keep text-muted">{bio}</p>
    </header>
  );
}
