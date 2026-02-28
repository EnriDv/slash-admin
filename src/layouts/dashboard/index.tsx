import Logo from "@/components/logo";
import { down, useMediaQuery } from "@/hooks";
import { useSettings } from "@/store/settingStore";
import { ThemeLayout } from "#/enum";
import Header from "./header";
import Main from "./main";
import { NavHorizontalLayout, NavMobileLayout, NavVerticalLayout, useFilteredNavData } from "./nav";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
	children?: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
	const isMobile = useMediaQuery(down("md"));

	return (
		<div data-slot="slash-layout-root" className="w-full min-h-screen bg-background">
			{isMobile ? <MobileLayout>{children}</MobileLayout> : <PcLayout>{children}</PcLayout>}
		</div>
	);
}

function MobileLayout({ children }: DashboardLayoutProps) {
	const navData = useFilteredNavData();
	return (
		<>
			{/* Sticky Header */}
			<Header leftSlot={<NavMobileLayout data={navData} />} />
			<Main>{children}</Main>
		</>
	);
}

function PcLayout({ children }: DashboardLayoutProps) {
	const { themeLayout } = useSettings();

	if (themeLayout === ThemeLayout.Horizontal) return <PcHorizontalLayout>{children}</PcHorizontalLayout>;
	return <PcVerticalLayout>{children}</PcVerticalLayout>;
}

function PcHorizontalLayout({ children }: DashboardLayoutProps) {
	const navData = useFilteredNavData();
	return (
		<>
			{/* Sticky Header */}
			<Header leftSlot={<Logo />} />
			{/* Sticky Nav */}
			<NavHorizontalLayout data={navData} />

			<Main>{children}</Main>
		</>
	);
}

function PcVerticalLayout({ children }: DashboardLayoutProps) {
	const settings = useSettings();
	const { themeLayout } = settings;
	const navData = useFilteredNavData();

	const mainPaddingLeft =
		themeLayout === ThemeLayout.Vertical ? "var(--layout-nav-width)" : "var(--layout-nav-width-mini)";

	return (
		<>
			{/* Fixed Header */}
			<NavVerticalLayout data={navData} />

			<div
				className="relative w-full min-h-screen flex flex-col transition-[padding] duration-300 ease-in-out"
				style={{
					paddingLeft: mainPaddingLeft,
				}}
			>
				<Header />
				<Main>{children}</Main>
			</div>
		</>
	);
}
