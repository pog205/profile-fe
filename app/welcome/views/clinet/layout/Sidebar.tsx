import type { CSSProperties } from "react";

interface SidebarItem {
    key: string;
    label: string;
    icon?: React.ReactNode;
}

interface SidebarProps {
    items: SidebarItem[];
    activeKey: string;
    onSelect?: (key: string) => void;
}

const sidebarStyle: CSSProperties = {
    width: 200,
    background: "#ffffff",
    borderRight: "1px solid #e5e7eb",
    padding: 16,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
};

const itemStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 10px",
    borderRadius: 8,
    color: "#374151",
    cursor: "pointer",
};

const activeItemStyle: CSSProperties = {
    ...itemStyle,
    background: "#eef2ff",
    color: "#4338ca",
    border: "1px solid #e0e7ff",
};

export const Sidebar = ({ items, activeKey, onSelect }: SidebarProps) => {
    return (
        <aside style={sidebarStyle}>
            <div style={{ color: "#1f2937", fontWeight: 700, marginBottom: 10 }}>Menu</div>
            <nav style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {items.map((item) => {
                    const style = item.key === activeKey ? activeItemStyle : itemStyle;
                    return (
                        <div key={item.key} style={style} onClick={() => onSelect?.(item.key)}>
                            {item.icon}
                            <span>{item.label}</span>
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
};

export default Sidebar;


