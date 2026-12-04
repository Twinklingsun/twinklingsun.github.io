const nodes = [
  { kind: "Клиент", title: "Бот в MAX", detail: "Заказ, загрузка фото и оплата в чате" },
  { kind: "Сервер", title: "Сервер и база", detail: "Хранит заказы, статусы и цены" },
  {
    kind: "Обработка",
    title: "Генерация схемы",
    tag: "очередь задач",
    detail: "Готовит макеты в фоне — бот не подвисает",
  },
  {
    kind: "Оплата",
    title: "Точка Банк",
    tag: "двойная проверка",
    detail: "Проверка платежей и защита от потерянных оплат",
  },
  { kind: "Доставка", title: "Доставка СДЭК", detail: "Выбор ПВЗ, накладные и штрихкоды" },
  { kind: "Производство", title: "Веб-админка цеха", detail: "Заказы, файлы в печать и смена цен" },
];

export function Architecture() {
  return (
    <ol aria-label="Как работает система" className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-stretch">
      {nodes.map((node, i) => (
        <li key={node.title} className="flex flex-col items-stretch gap-2 lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center">
          <div
            tabIndex={0}
            className="group grid h-full flex-1 content-start gap-x-6 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-2 focus-visible:border-line-strong focus-visible:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg sm:grid-cols-[140px_1fr] lg:flex lg:flex-col"
          >
            <span className="flex items-center gap-2 text-xs text-subtle sm:row-span-3 sm:self-start sm:pt-0.5 lg:pt-0">
              <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span aria-hidden className="h-px w-2 bg-line-strong" />
              {node.kind}
            </span>
            <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 sm:mt-0 lg:mt-3 lg:block">
              <span className="text-sm font-semibold tracking-tight text-fg">{node.title}</span>
              {node.tag && (
                <span className="inline-flex w-fit items-center rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11px] leading-4 text-muted transition-colors group-hover:border-line-strong group-hover:text-fg lg:mt-1.5 lg:flex">
                  {node.tag}
                </span>
              )}
            </span>
            <span className="mt-2 text-[13px] leading-snug text-muted sm:mt-1 lg:mt-2">{node.detail}</span>
          </div>
          {i < nodes.length - 1 && <Arrow />}
        </li>
      ))}
    </ol>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-4 shrink-0 self-center rotate-90 text-line-strong lg:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8h11M9.5 4.5 13 8l-3.5 3.5" />
    </svg>
  );
}
