export type LinkItem = {
  title: string;
  url: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 이름, 소개, 사진, 링크는 이 파일에서 수정합니다.
// 사진은 public 폴더에 넣고 image에 "/파일명"을 적습니다.
export const profile: ProfileData = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
  // TODO: 예시 주소를 실제 주소로 바꾸기
  links: [
    { title: "GitHub", url: "https://example.com/github" },
    { title: "LinkedIn", url: "https://example.com/linkedin" },
    { title: "Blog", url: "https://example.com/blog" },
  ],
};
