type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      // 마우스 가운데 버튼으로 새 탭을 여는 경우도 클릭으로 셉니다.
      onAuxClick={(event) => {
        if (event.button === 1) onClick();
      }}
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center font-semibold break-keep shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_10px_30px_-12px_rgb(120_60_30/0.22)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="col-start-2">{title}</span>
      <span className="justify-self-end text-xs font-normal whitespace-nowrap tabular-nums text-muted">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
