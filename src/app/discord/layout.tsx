
import BotDisabledModal from "@/components/BotDisabledModal";

export default function DiscordLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {children}
            <BotDisabledModal />
        </>
    );
}
