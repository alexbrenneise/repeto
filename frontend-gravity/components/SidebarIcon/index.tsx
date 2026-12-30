import { Icon } from "@gravity-ui/uikit";
import type { IconData } from "@gravity-ui/uikit";

type SidebarIconProps = {
    icon: IconData;
    size?: number;
    className?: string;
};

const SidebarIcon = ({ icon, size = 25, className = "" }: SidebarIconProps) => (
    <span
        className={`repeto-sidebar-icon ${className}`.trim()}
        style={{ width: size, height: size }}
        aria-hidden="true"
    >
        <span className="repeto-sidebar-icon__glyph">
            <Icon data={icon} size={size} />
        </span>
    </span>
);

export default SidebarIcon;
