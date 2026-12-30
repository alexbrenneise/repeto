import {
    ArrowRightFromSquare,
    ArrowUpFromSquare,
    Bell,
    BookOpen,
    Box,
    ChartColumn,
    CircleInfo,
    ClockArrowRotateLeft,
    FileText,
    FolderOpen,
    Gear,
    Globe,
    House,
    Person,
    ShieldCheck,
    PersonPlus,
    Persons,
    PlugConnection,
    Receipt,
    SquareCheck,
    Thunderbolt,
} from "@gravity-ui/icons";
import type { IconData } from "@gravity-ui/uikit";

type NavIconItem = {
    key: string;
    label: string;
    icon?: IconData;
};

type NavIconRule = {
    keys: string[];
    words?: string[];
    icon: IconData;
};

const navIconRules: NavIconRule[] = [
    { keys: ["lesson", "lessons"], icon: BookOpen as IconData },
    { keys: ["payment", "payments"], icon: Receipt as IconData },
    { keys: ["dashboard"], icon: House as IconData },
    { keys: ["overview"], words: ["обзор"], icon: ChartColumn as IconData },
    { keys: ["private", "package", "packages"], words: ["пакет", "обычн"], icon: Box as IconData },
    { keys: ["public", "public-page"], words: ["публич"], icon: Globe as IconData },
    { keys: ["debtors"], icon: Persons as IconData },
    { keys: ["files"], icon: FolderOpen as IconData },
    { keys: ["access"], icon: ShieldCheck as IconData },
    { keys: ["account", "profile"], icon: Person as IconData },
    { keys: ["integration", "integrations"], words: ["интеграц", "integration"], icon: PlugConnection as IconData },
    { keys: ["policy", "policies"], words: ["полит", "policy"], icon: FileText as IconData },
    { keys: ["notes"], icon: FileText as IconData },
    { keys: ["homework"], icon: SquareCheck as IconData },
    { keys: ["activity", "history"], words: ["истор"], icon: ClockArrowRotateLeft as IconData },
    { keys: ["export"], icon: ArrowUpFromSquare as IconData },
    { keys: ["logout", "exit"], words: ["выйти", "logout"], icon: ArrowRightFromSquare as IconData },
    { keys: ["notification", "notifications"], words: ["уведом", "notification"], icon: Bell as IconData },
    {
        keys: ["settings", "setup", "security"],
        words: ["настро", "безопас", "setting", "security"],
        icon: Gear as IconData,
    },
    { keys: ["support", "help", "info"], words: ["поддерж", "support"], icon: CircleInfo as IconData },
];

function findNavIcon(item: NavIconItem): IconData | undefined {
    if (item.icon) return item.icon;

    const key = item.key.toLowerCase();
    const label = item.label.toLowerCase();

    if (key === "create") {
        if (label.includes("оплат")) return Receipt as IconData;
        if (label.includes("пакет")) return Box as IconData;
        return PersonPlus as IconData;
    }

    return navIconRules.find(
        (rule) => rule.keys.includes(key) || rule.words?.some((word) => label.includes(word)),
    )?.icon;
}

export function hasNavIcon(item: NavIconItem): boolean {
    return Boolean(findNavIcon(item));
}

export function resolveNavIcon(item: NavIconItem): IconData {
    return findNavIcon(item) || (Thunderbolt as IconData);
}
