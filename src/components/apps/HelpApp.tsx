import HelpSettings from "@/components/settings/sections/HelpSettings";
import { usePortfolio } from "@/context/PortfolioContext";

export default function HelpApp() {
    const { mode } = usePortfolio();
    const isAdmin = mode === "admin";

    return (
        <div
            className="p-4 lg:p-8 overflow-auto opacity-100 no-scrollbar"
        >
            <HelpSettings mode={isAdmin ? "admin" : "viewer"} />
        </div>
    );
}
