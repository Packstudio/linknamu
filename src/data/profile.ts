export type LinkItem = {
  // 클릭 수를 저장하는 이름표. 바꾸면 그 링크의 클릭 수가 0부터 다시 시작됩니다.
  id: string;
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
// 사진은 public 폴더에 넣고 image에 "/파일명"을 적거나, 외부 이미지 주소를 적습니다.
export const profile: ProfileData = {
  name: "토니 스타크",
  bio: "풀스택 개발자 : 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "🐙 깃허브", url: "https://github.com/packstudio" },
    { id: "blog", title: "📝 블로그", url: "https://dtong.tistory.com/" },
    { id: "naver", title: "🔍 네이버", url: "https://naver.com" },
  ],
};
