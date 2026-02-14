// src/components/apps/projects/BreadcrumbNav.tsx

type Props = {
    selected:
    | {
        section: "projects" | "research";
        item: { name: string };
    }
    | null;
    onHome: () => void;
};

export function BreadcrumbNav({ selected, onHome }: Props) {
    return (
        <div className=" text-[13px] lg:text-[14px] font-medium opacity-80 border-b border-[var(--os-border)] px-4 py-2 flex items-center gap-3 lg:gap-2">

            <button
                onClick={onHome}
                className="hover:underline cursor-pointer"
            >
                Home
            </button>

            {selected && (
                <>
                    <span>/</span>
                    <span>
                        {selected.section === "projects"
                            ? "Projects"
                            : "Research Papers"}
                    </span>

                    <span>/</span>
                    <span className="opacity-90">
                        {selected.item.name}
                    </span>
                </>
            )}
        </div>
    );
}
