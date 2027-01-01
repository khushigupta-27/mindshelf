const items = [
  { type: 'task', title: 'Book train tickets', text: 'Friday, 6:00 pm' },
  { type: 'list', title: 'Groceries', lines: ['Rice', 'Curry leaves', 'Coffee'] },
  { type: 'note', title: 'Podcast idea', text: 'Night trains, and the people who love them' },
  { type: 'task', title: 'Call the bank', text: 'Today, 4:30 pm' },
  { type: 'list', title: 'Weekend reset', lines: ['Laundry', 'Water plants', 'Call Dad', 'Plan meals'] },
];

const looks = {
  task: 'min-h-34 w-56 rounded-t-md bg-coral text-[#3a1005]',
  list: 'min-h-52 w-48 rounded-t-md bg-aqua text-[#08323c]',
  note: 'min-h-43 w-50 rounded-tl-xs rounded-tr-[26px] bg-amber text-[#382600]',
};

const sets = [0, 1, 2, 3];

export default function Shelf() {
  return (
    <div>
      <div className="overflow-hidden pt-20">
        <div className="flex w-max animate-glide items-end pt-7 hover:[animation-play-state:paused]">
          {sets.flatMap((set) =>
            items.map((item, i) => (
              <article
                key={`${set}-${item.title}`}
                aria-hidden={set > 0}
                className="shrink-0 pl-5.5 transition-[translate] duration-300 hover:-translate-y-4"
              >
                <div
                  className={`animate-settle p-4.5 ${looks[item.type]}`}
                  style={{
                    animationDelay: `${0.35 + Math.min(set * items.length + i, 9) * 0.13}s`,
                    '--tilt': i % 2 ? '4deg' : '-4deg',
                  }}
                >
                  <h3 className="text-[19px] leading-snug font-semibold">{item.title}</h3>
                  {item.text && <p className="mt-2 text-base leading-snug">{item.text}</p>}
                  {item.lines?.map((line) => (
                    <p key={line} className="mt-2 flex items-center gap-2.5 text-base">
                      <span className="size-3.5 rounded-[3px] border-2" />
                      {line}
                    </p>
                  ))}
                </div>
              </article>
            )),
          )}
        </div>
      </div>
      <div className="h-5.5 border-b-10 border-[#b9cfc9] bg-[#f1f7f5] box-content" />
    </div>
  );
}