import { useEffect, useRef, useState, useCallback } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/router";
import { Icon, DropdownMenu } from "@gravity-ui/uikit";
import {
    ArrowLeft,
    Thunderbolt,
    Xmark,
} from "@gravity-ui/icons";
import type { IconData } from "@gravity-ui/uikit";
import SidebarIcon from "@/components/SidebarIcon";
import { hasNavIcon, resolveNavIcon } from "@/components/SidebarIcon/navIcons";
import { useShellContextSidebar } from "@/components/GravityLayout/context-sidebar";

const GDropdownMenu = DropdownMenu as any;

type PageOverlayNavItem = {
    key: string;
    label: string;
    icon?: IconData;
};

type PageOverlayProps = {
    /** Title shown below the breadcrumb */
    title: ReactNode;
    /** Optional breadcrumb above the title */
    breadcrumb?: string;
    /** Sidebar nav items */
    nav?: PageOverlayNavItem[];
    /** Currently active nav key */
    activeNav?: string;
    /** Called when nav item is clicked */
    onNavChange?: (key: string) => void;
    /** Sidebar header (above nav, below title) — e.g. avatar + info */
    sidebarHeader?: ReactNode;
    /** Hide global primary action button ("Создать") in shell context sidebar */
    hidePrimaryAction?: boolean;
    /** Main content area */
    children: ReactNode;
    /** Where to go when back is clicked. Defaults to router.back() */
    backHref?: string;
    /** Optional extra className for root overlay container */
    className?: string;
};

const PageOverlay = ({
    title,
    breadcrumb,
    nav,
    activeNav,
    onNavChange,
    sidebarHeader,
    hidePrimaryAction,
    children,
    backHref,
    className,
}: PageOverlayProps) => {
    const router = useRouter();
    const shellContextSidebar = useShellContextSidebar();
    const [isLeaving, setIsLeaving] = useState(false);
    const [isMobileViewport, setIsMobileViewport] = useState(false);
    const [quickActionsOpen, setQuickActionsOpen] = useState(false);
    const overlayRef = useRef<HTMLDivElement>(null);
    const useShellContextMode = Boolean(shellContextSidebar) && !isMobileViewport;
    const isRailSidebarEntry = backHref === "/dashboard";
    const hideMobileOverlayHeading = isMobileViewport && isRailSidebarEntry;
    const hideMobileSidebar = hideMobileOverlayHeading && !sidebarHeader;

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        const mediaQuery = window.matchMedia("(max-width: 768px)");
        const syncViewport = () => {
            setIsMobileViewport(mediaQuery.matches);
        };

        syncViewport();

        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", syncViewport);
            return () => {
                mediaQuery.removeEventListener("change", syncViewport);
            };
        }

        mediaQuery.addListener(syncViewport);
        return () => {
            mediaQuery.removeListener(syncViewport);
        };
    }, []);

    useEffect(() => {
        if (useShellContextMode) {
            document.body.classList.add("repeto-shell-page-context-active");
            return () => {
                document.body.classList.remove("repeto-shell-page-context-active");
            };
        }

        // Keep legacy full-overlay behavior on mobile.
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.classList.add("repeto-page-overlay-open");
        return () => {
            document.body.style.overflow = prev;
            document.body.classList.remove("repeto-page-overlay-open");
        };
    }, [useShellContextMode]);

    useEffect(() => {
        if (!shellContextSidebar) return;

        if (!useShellContextMode) {
            shellContextSidebar.setShellContextSidebar(null);
            return;
        }

        shellContextSidebar.setShellContextSidebar({
            title,
            breadcrumb,
            nav,
            activeNav,
            onNavChange,
            sidebarHeader,
            hidePrimaryAction,
            backHref,
        });

        return () => {
            shellContextSidebar.setShellContextSidebar(null);
        };
    }, [
        activeNav,
        backHref,
        breadcrumb,
        nav,
        onNavChange,
        shellContextSidebar,
        sidebarHeader,
        hidePrimaryAction,
        title,
        useShellContextMode,
    ]);

    const mobileNavMenuItems = (nav || []).map((item) => ({
        key: item.key,
        text: item.label,
        icon: resolveNavIcon(item),
        disabled: activeNav === item.key,
        action: () => onNavChange?.(item.key),
    }));

    const handleBack = useCallback(() => {
        if (backHref) {
            // Navigate immediately to avoid showing the underlying layout for a split second.
            router.push(backHref);
            return;
        }

        setIsLeaving(true);
        setTimeout(() => {
            router.back();
        }, 300);
    }, [backHref, router]);

    return (
        <div
            ref={overlayRef}
            className={`page-overlay${className ? ` ${className}` : ""}${isLeaving ? " page-overlay--leaving" : ""}${useShellContextMode ? " page-overlay--shell" : ""}`}
        >
            {/* Back button */}
            {!useShellContextMode && !hideMobileOverlayHeading && (
                <button
                    type="button"
                    className="page-overlay__back"
                    onClick={handleBack}
                    aria-label="Назад"
                >
                    <Icon data={ArrowLeft as IconData} size={20} />
                </button>
            )}

            <div className="page-overlay__layout">
                {/* Sidebar */}
                {!useShellContextMode && !hideMobileSidebar && (
                <aside className="page-overlay__sidebar">
                    {!hideMobileOverlayHeading && <h2 className="page-overlay__title">{title}</h2>}

                    {sidebarHeader}

                    {nav && nav.length > 0 && (
                        <nav className="page-overlay__nav page-overlay__nav--section">
                            {nav.map((item) => {
                                const resolvedIcon = resolveNavIcon(item);

                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        className={`page-overlay__nav-item page-overlay__nav-item--section${
                                            activeNav === item.key
                                                ? " page-overlay__nav-item--active"
                                                : ""
                                        }`}
                                        onClick={() => {
                                            onNavChange?.(item.key);
                                        }}
                                    >
                                        {hasNavIcon(item) && (
                                            <span className="page-overlay__nav-item-icon" aria-hidden="true">
                                                <SidebarIcon icon={resolvedIcon} size={26} />
                                            </span>
                                        )}
                                        {item.label}
                                    </button>
                                );
                            })}
                        </nav>
                    )}
                </aside>
                )}

                {/* Content */}
                <main className={`page-overlay__content${useShellContextMode ? " page-overlay__content--shell" : ""}`}>
                    {children}
                </main>
            </div>

            {!useShellContextMode && mobileNavMenuItems.length > 0 && (
                <>
                    {quickActionsOpen && (
                        <button
                            type="button"
                            className="repeto-quick-actions-backdrop"
                            aria-label="Закрыть быстрые действия"
                            onClick={() => {
                                setQuickActionsOpen(false);
                            }}
                        />
                    )}

                    <div
                        className={`page-overlay__fab-wrap${quickActionsOpen ? " page-overlay__fab-wrap--open" : ""}`}
                        aria-label="Быстрые действия"
                    >
                    <GDropdownMenu
                        open={quickActionsOpen}
                        onOpenToggle={(open: boolean) => {
                            setQuickActionsOpen(open);
                        }}
                        popupProps={{
                            placement: "top",
                            className: "page-overlay__fab-popup",
                        }}
                        renderSwitcher={(props: any) => (
                            <button
                                type="button"
                                className="page-overlay__fab"
                                aria-label={quickActionsOpen ? "Закрыть быстрые действия" : "Открыть быстрые действия"}
                                {...props}
                            >
                                <Icon data={quickActionsOpen ? Xmark : Thunderbolt as IconData} size={22} />
                            </button>
                        )}
                    >
                        <div className="repeto-quick-actions-menu">
                            <div className="repeto-quick-actions-menu__list">
                                {mobileNavMenuItems.map((item) => (
                                    <button
                                        key={item.key}
                                        type="button"
                                        className={`repeto-quick-actions-menu__item${item.disabled ? " repeto-quick-actions-menu__item--disabled" : ""}`}
                                        disabled={item.disabled}
                                        onClick={() => {
                                            if (item.disabled) return;
                                            setQuickActionsOpen(false);
                                            item.action();
                                        }}
                                    >
                                        <span className="repeto-quick-actions-menu__item-icon" aria-hidden="true">
                                            <SidebarIcon icon={item.icon} size={24} />
                                        </span>
                                        <span className="repeto-quick-actions-menu__item-text">{item.text}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </GDropdownMenu>
                    </div>
                </>
            )}
        </div>
    );
};

export default PageOverlay;
