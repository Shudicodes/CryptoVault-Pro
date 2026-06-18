"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Bitcoin,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Copy,
  CreditCard,
  Download,
  Eye,
  Fingerprint,
  Gauge,
  Globe2,
  KeyRound,
  Landmark,
  Layers3,
  LineChart,
  LockKeyhole,
  LogIn,
  MailCheck,
  Menu,
  Moon,
  Newspaper,
  PieChart,
  QrCode,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Timer,
  TrendingDown,
  TrendingUp,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  X,
  Zap,
  type LucideIcon
} from "lucide-react";

type Direction = "up" | "down";

type Metric = {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
  tone: "gold" | "blue" | "green" | "red" | "violet";
};

type MarketAsset = {
  symbol: string;
  name: string;
  price: string;
  change: string;
  volume: string;
  direction: Direction;
  accent: string;
};

type WalletAsset = {
  asset: string;
  network: string;
  address: string;
  balance: string;
  confirmations: string;
  status: string;
  accent: string;
};

type Transaction = {
  type: string;
  asset: string;
  amount: string;
  value: string;
  status: string;
  time: string;
  direction: Direction;
};

const navItems: { label: string; icon: LucideIcon }[] = [
  { label: "Overview", icon: Layers3 },
  { label: "Wallets", icon: Wallet },
  { label: "Investments", icon: TrendingUp },
  { label: "Markets", icon: BarChart3 },
  { label: "Transactions", icon: CreditCard },
  { label: "Referrals", icon: Users },
  { label: "Profile", icon: Settings },
  { label: "Admin", icon: ShieldCheck }
];

const portfolioMetrics: Metric[] = [
  {
    label: "Total Portfolio Balance",
    value: "$842,519.44",
    delta: "+18.7% this month",
    icon: PieChart,
    tone: "gold"
  },
  {
    label: "Total Deposits",
    value: "$512,884.20",
    delta: "+$42,100 pending",
    icon: ArrowDownLeft,
    tone: "blue"
  },
  {
    label: "Total Withdrawals",
    value: "$126,430.00",
    delta: "2 approvals queued",
    icon: ArrowUpRight,
    tone: "violet"
  },
  {
    label: "Total Profit",
    value: "$203,205.24",
    delta: "+$7,820 today",
    icon: TrendingUp,
    tone: "green"
  },
  {
    label: "Available Balance",
    value: "$91,775.80",
    delta: "Ready to deploy",
    icon: CircleDollarSign,
    tone: "gold"
  }
];

const marketAssets: MarketAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: "$104,820.20",
    change: "+4.22%",
    volume: "$42.8B",
    direction: "up",
    accent: "#f7c948"
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: "$5,843.16",
    change: "+2.91%",
    volume: "$21.4B",
    direction: "up",
    accent: "#26e6ff"
  },
  {
    symbol: "USDT",
    name: "Tether",
    price: "$1.00",
    change: "+0.01%",
    volume: "$63.2B",
    direction: "up",
    accent: "#22c55e"
  },
  {
    symbol: "BNB",
    name: "BNB",
    price: "$771.92",
    change: "+5.11%",
    volume: "$2.8B",
    direction: "up",
    accent: "#f59e0b"
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: "$241.08",
    change: "-1.38%",
    volume: "$7.6B",
    direction: "down",
    accent: "#8b5cf6"
  },
  {
    symbol: "XRP",
    name: "XRP",
    price: "$2.84",
    change: "+1.74%",
    volume: "$5.2B",
    direction: "up",
    accent: "#60a5fa"
  }
];

const walletAssets: WalletAsset[] = [
  {
    asset: "Bitcoin",
    network: "BTC",
    address: "bc1q9x7u...8k2m",
    balance: "2.4821 BTC",
    confirmations: "3/3",
    status: "Auto credit enabled",
    accent: "#f7c948"
  },
  {
    asset: "Ethereum",
    network: "ERC20",
    address: "0x89c1...dA91",
    balance: "38.02 ETH",
    confirmations: "12/12",
    status: "Verified",
    accent: "#26e6ff"
  },
  {
    asset: "USDT",
    network: "TRC20",
    address: "TM6e2...qR4p",
    balance: "54,200 USDT",
    confirmations: "19/20",
    status: "Confirmation pending",
    accent: "#22c55e"
  },
  {
    asset: "USDT",
    network: "ERC20",
    address: "0x5F21...A3e8",
    balance: "18,450 USDT",
    confirmations: "12/12",
    status: "Verified",
    accent: "#16a34a"
  },
  {
    asset: "BNB",
    network: "BEP20",
    address: "0x7B45...C882",
    balance: "192.4 BNB",
    confirmations: "15/15",
    status: "Verified",
    accent: "#f59e0b"
  },
  {
    asset: "Solana",
    network: "SOL",
    address: "7u3Qa...Vq9a",
    balance: "1,804 SOL",
    confirmations: "32/32",
    status: "Verified",
    accent: "#8b5cf6"
  },
  {
    asset: "Litecoin",
    network: "LTC",
    address: "ltc1q...n5fj",
    balance: "428.6 LTC",
    confirmations: "6/6",
    status: "Verified",
    accent: "#94a3b8"
  },
  {
    asset: "XRP",
    network: "XRP",
    address: "rP4Gh...xTag",
    balance: "52,900 XRP",
    confirmations: "Ledger sync",
    status: "Destination tag active",
    accent: "#60a5fa"
  }
];

const transactions: Transaction[] = [
  {
    type: "Deposit",
    asset: "USDT TRC20",
    amount: "+25,000 USDT",
    value: "$25,000.00",
    status: "Confirmed",
    time: "2 minutes ago",
    direction: "up"
  },
  {
    type: "Withdrawal",
    asset: "BTC",
    amount: "-0.84 BTC",
    value: "$88,048.96",
    status: "Admin review",
    time: "14 minutes ago",
    direction: "down"
  },
  {
    type: "Profit",
    asset: "VIP Plan",
    amount: "+$7,820.00",
    value: "Daily ROI",
    status: "Credited",
    time: "1 hour ago",
    direction: "up"
  },
  {
    type: "Referral",
    asset: "Level 2",
    amount: "+$1,204.50",
    value: "Commission",
    status: "Available",
    time: "3 hours ago",
    direction: "up"
  }
];

const investmentPlans = [
  {
    name: "Starter",
    roi: "1.2%",
    duration: "7 days",
    min: "$250",
    max: "$4,999",
    capacity: "74%",
    accent: "#26e6ff"
  },
  {
    name: "Silver",
    roi: "1.8%",
    duration: "14 days",
    min: "$5,000",
    max: "$24,999",
    capacity: "62%",
    accent: "#94a3b8"
  },
  {
    name: "Gold",
    roi: "2.6%",
    duration: "30 days",
    min: "$25,000",
    max: "$99,999",
    capacity: "88%",
    accent: "#f7c948"
  },
  {
    name: "Platinum",
    roi: "3.4%",
    duration: "45 days",
    min: "$100,000",
    max: "$499,999",
    capacity: "51%",
    accent: "#8b5cf6"
  },
  {
    name: "VIP",
    roi: "4.2%",
    duration: "60 days",
    min: "$500,000",
    max: "Custom",
    capacity: "39%",
    accent: "#22c55e"
  }
];

const adminStats = [
  ["Total Users", "48,219", "+1,204"],
  ["Active Users", "31,882", "+8.9%"],
  ["Total Deposits", "$92.4M", "+$2.1M"],
  ["Total Withdrawals", "$37.8M", "186 queued"],
  ["Total Revenue", "$14.6M", "+22.4%"],
  ["Total Investments", "$68.2M", "9,214 active"]
];

const authTabs = ["Login", "Register", "Forgot", "Verify", "2FA", "KYC"];

const homepageSections = [
  "Hero + live prices",
  "Trusted investors",
  "Investment plans",
  "Market overview",
  "Referral program",
  "Testimonials",
  "FAQ",
  "Footer"
];

const sitePages = [
  "Homepage",
  "About Us",
  "Investment Plans",
  "Markets",
  "Blog",
  "FAQ",
  "Contact Us",
  "Terms",
  "Privacy"
];

export default function Home() {
  const [activeView, setActiveView] = useState("Overview");
  const [lightMode, setLightMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState("Login");

  const activeContent = useMemo(() => {
    const views: Record<string, ReactNode> = {
      Overview: <OverviewSection />,
      Wallets: <WalletSection />,
      Investments: <InvestmentSection />,
      Markets: <MarketSection />,
      Transactions: <TransactionSection />,
      Referrals: <ReferralSection />,
      Profile: <ProfileSection />,
      Admin: <AdminSection />
    };

    return views[activeView] ?? views.Overview;
  }, [activeView]);

  return (
    <main
      className={`${lightMode ? "light" : ""} app-bg min-h-screen overflow-hidden text-[var(--text)]`}
    >
      <div className="grid-sheen pointer-events-none fixed inset-0 opacity-60" />
      <div className="pointer-events-none fixed left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[rgba(247,201,72,0.08)] blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[1760px] gap-4 px-4 py-4 lg:gap-6 lg:px-6">
        <Sidebar activeView={activeView} onChange={setActiveView} />

        <div className="min-w-0 flex-1">
          <Topbar
            activeView={activeView}
            lightMode={lightMode}
            mobileMenuOpen={mobileMenuOpen}
            onToggleLight={() => setLightMode((value) => !value)}
            onToggleMenu={() => setMobileMenuOpen((value) => !value)}
          />

          {mobileMenuOpen ? (
            <MobileNavigation activeView={activeView} onChange={setActiveView} />
          ) : null}

          <HeroPanel />
          <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_390px]">
            <div className="min-w-0 space-y-4">{activeContent}</div>
            <aside className="space-y-4">
              <AuthPanel authMode={authMode} onAuthModeChange={setAuthMode} />
              <NotificationPanel />
              <SecurityOpsPanel />
            </aside>
          </section>
        </div>
      </div>
    </main>
  );
}

function Sidebar({
  activeView,
  onChange
}: {
  activeView: string;
  onChange: (view: string) => void;
}) {
  return (
    <aside className="glass sticky top-4 hidden h-[calc(100vh-2rem)] w-72 shrink-0 rounded-lg p-4 lg:flex lg:flex-col">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-lg border border-[rgba(247,201,72,0.45)] bg-[rgba(247,201,72,0.14)] text-[var(--gold)]">
          <LockKeyhole size={22} />
        </div>
        <div>
          <p className="text-lg font-semibold">CryptoVault Pro</p>
          <p className="text-xs text-[var(--muted)]">Institutional wealth OS</p>
        </div>
      </div>

      <nav className="mt-8 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.label;

          return (
            <button
              key={item.label}
              onClick={() => onChange(item.label)}
              className={`flex h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm transition ${
                isActive
                  ? "border border-[rgba(247,201,72,0.35)] bg-[rgba(247,201,72,0.13)] text-[var(--gold)]"
                  : "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {isActive ? <ChevronRight className="ml-auto" size={16} /> : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3">
        <div className="rounded-lg border border-[rgba(38,230,255,0.18)] bg-[rgba(38,230,255,0.08)] p-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            <ShieldCheck className="text-[var(--cyan)]" size={18} />
            Custody Shield
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs text-[var(--muted)]">
            <div className="rounded-md bg-[var(--surface-muted)] p-2">
              <p className="text-[var(--text)]">2FA</p>
              <p>On</p>
            </div>
            <div className="rounded-md bg-[var(--surface-muted)] p-2">
              <p className="text-[var(--text)]">KYC</p>
              <p>Tier 3</p>
            </div>
            <div className="rounded-md bg-[var(--surface-muted)] p-2">
              <p className="text-[var(--text)]">RBAC</p>
              <p>Active</p>
            </div>
          </div>
        </div>
        <button className="premium-button flex h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-semibold">
          <Sparkles size={17} />
          Upgrade to VIP
        </button>
      </div>
    </aside>
  );
}

function Topbar({
  activeView,
  lightMode,
  mobileMenuOpen,
  onToggleLight,
  onToggleMenu
}: {
  activeView: string;
  lightMode: boolean;
  mobileMenuOpen: boolean;
  onToggleLight: () => void;
  onToggleMenu: () => void;
}) {
  return (
    <header className="glass sticky top-4 z-20 flex min-h-16 items-center gap-3 rounded-lg px-3 py-3 lg:px-5">
      <button
        onClick={onToggleMenu}
        className="ghost-button grid h-10 w-10 place-items-center rounded-md lg:hidden"
        aria-label="Toggle navigation"
      >
        {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
      <div className="hidden min-w-0 sm:block">
        <p className="text-xs uppercase text-[var(--muted)]">Command center</p>
        <h1 className="truncate text-xl font-semibold">{activeView}</h1>
      </div>
      <div className="ml-auto hidden min-w-0 flex-1 items-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 md:flex md:max-w-xl">
        <Search className="mr-2 shrink-0 text-[var(--muted)]" size={18} />
        <input
          suppressHydrationWarning
          className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
          placeholder="Search users, wallet addresses, transactions, plans"
        />
      </div>
      <button
        onClick={onToggleLight}
        className="ghost-button grid h-10 w-10 shrink-0 place-items-center rounded-md"
        aria-label="Toggle theme"
      >
        {lightMode ? <Moon size={18} /> : <Sun size={18} />}
      </button>
      <button className="ghost-button relative grid h-10 w-10 shrink-0 place-items-center rounded-md">
        <Bell size={18} />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--red)]" />
      </button>
      <button className="premium-button hidden h-10 items-center gap-2 rounded-md px-4 text-sm font-semibold sm:flex">
        <LogIn size={17} />
        Client Access
      </button>
    </header>
  );
}

function MobileNavigation({
  activeView,
  onChange
}: {
  activeView: string;
  onChange: (view: string) => void;
}) {
  return (
    <nav className="glass mt-4 grid grid-cols-2 gap-2 rounded-lg p-2 sm:grid-cols-4 lg:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.label;

        return (
          <button
            key={item.label}
            onClick={() => onChange(item.label)}
            className={`flex h-11 items-center justify-center gap-2 rounded-md text-sm ${
              isActive
                ? "bg-[rgba(247,201,72,0.14)] text-[var(--gold)]"
                : "text-[var(--muted)]"
            }`}
          >
            <Icon size={17} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

function HeroPanel() {
  return (
    <section className="gold-line mt-4 overflow-hidden rounded-lg border border-[var(--border)] bg-[rgba(255,255,255,0.04)]">
      <div className="relative grid gap-6 p-4 md:p-6 xl:grid-cols-[minmax(0,1fr)_430px]">
        <div className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute left-8 top-8 h-28 w-28 rounded-full bg-[rgba(247,201,72,0.16)] blur-3xl" />
          <div className="absolute bottom-4 right-20 h-32 w-32 rounded-full bg-[rgba(38,230,255,0.12)] blur-3xl" />
        </div>

        <div className="relative min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(247,201,72,0.32)] bg-[rgba(247,201,72,0.1)] px-3 py-1 text-sm text-[var(--gold)]">
            <Zap size={15} />
            Real-time crypto wealth platform
          </div>
          <div className="mt-5 max-w-4xl">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              CryptoVault Pro
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              Premium wallet custody, investment automation, referral growth, and admin control in one secure Web3 dashboard.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="premium-button flex h-11 items-center gap-2 rounded-md px-4 text-sm font-semibold">
              <ArrowDownLeft size={18} />
              Deposit Crypto
            </button>
            <button className="ghost-button flex h-11 items-center gap-2 rounded-md px-4 text-sm font-semibold">
              <TrendingUp size={18} />
              Start Investment
            </button>
            <button className="ghost-button flex h-11 items-center gap-2 rounded-md px-4 text-sm font-semibold">
              <ShieldCheck size={18} />
              Verify KYC
            </button>
          </div>

          <div className="mt-8 overflow-hidden rounded-lg border border-[var(--border)] bg-[rgba(255,255,255,0.045)] py-3">
            <div className="ticker-track flex w-max gap-3">
              {[...marketAssets, ...marketAssets].map((asset, index) => (
                <div
                  key={`${asset.symbol}-${index}`}
                  className="flex min-w-56 items-center gap-3 border-r border-[var(--border)] px-4"
                >
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-[#07111f]"
                    style={{ background: asset.accent }}
                  >
                    {asset.symbol}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{asset.price}</span>
                    <span
                      className={`text-xs ${
                        asset.direction === "up"
                          ? "text-[var(--green)]"
                          : "text-[var(--red)]"
                      }`}
                    >
                      {asset.change} · {asset.volume}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="glass-strong scanline float-slow rounded-lg p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-[var(--muted)]">Vault Health</p>
                <p className="text-3xl font-semibold">99.98%</p>
              </div>
              <div className="pulse-ring grid h-14 w-14 place-items-center rounded-full border border-[rgba(38,230,255,0.4)] bg-[rgba(38,230,255,0.1)] text-[var(--cyan)]">
                <Fingerprint size={26} />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                ["Cold vault", "Encrypted"],
                ["WebSocket", "Live"],
                ["PostgreSQL", "Synced"],
                ["Redis risk cache", "18 ms"]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3"
                >
                  <p className="text-xs text-[var(--muted)]">{label}</p>
                  <p className="mt-1 text-sm font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <MiniLineChart />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OverviewSection() {
  return (
    <>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {portfolioMetrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <Panel>
          <SectionHeader
            icon={LineChart}
            title="Investment Performance"
            action="Live P/L"
          />
          <PerformanceGraph />
        </Panel>

        <Panel>
          <SectionHeader
            icon={Activity}
            title="Recent Transactions"
            action="Export"
          />
          <div className="mt-4 space-y-3">
            {transactions.map((transaction) => (
              <TransactionRow key={`${transaction.type}-${transaction.time}`} transaction={transaction} />
            ))}
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Panel>
          <SectionHeader icon={Globe2} title="Live Market Pulse" action="24h" />
          <MarketTable compact />
        </Panel>
        <Panel>
          <SectionHeader icon={Newspaper} title="Homepage & Pages" action="CMS" />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold">Homepage Sections</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {homepageSections.map((section) => (
                  <div
                    key={section}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-xs text-[var(--muted)]"
                  >
                    {section}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Additional Pages</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sitePages.map((page) => (
                  <span
                    key={page}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--muted)]"
                  >
                    {page}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Panel>
      </section>
    </>
  );
}

function WalletSection() {
  return (
    <>
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel>
          <SectionHeader icon={Wallet} title="Wallet Addresses" action="Generate" />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {walletAssets.map((wallet) => (
              <div
                key={`${wallet.asset}-${wallet.network}`}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-full text-xs font-bold text-[#07111f]"
                    style={{ background: wallet.accent }}
                  >
                    {wallet.network.slice(0, 3)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{wallet.asset}</p>
                    <p className="text-xs text-[var(--muted)]">{wallet.network}</p>
                  </div>
                  <button className="ghost-button ml-auto grid h-9 w-9 place-items-center rounded-md">
                    <Copy size={16} />
                  </button>
                </div>
                <p className="mt-4 truncate rounded-md border border-[var(--border)] bg-[rgba(0,0,0,0.12)] px-3 py-2 font-mono text-xs text-[var(--muted)]">
                  {wallet.address}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span>{wallet.balance}</span>
                  <span className="text-[var(--muted)]">{wallet.confirmations}</span>
                </div>
                <p className="mt-2 text-xs text-[var(--muted)]">{wallet.status}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <SectionHeader icon={QrCode} title="Deposit QR" action="BTC" />
          <QRCodeMock />
          <div className="mt-4 rounded-md border border-[rgba(247,201,72,0.24)] bg-[rgba(247,201,72,0.1)] p-3 text-sm">
            <p className="font-semibold text-[var(--gold)]">Auto credit after confirmation</p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Blockchain listener watches memo, network, confirmations, and risk flags.
            </p>
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Panel>
          <SectionHeader icon={Clock3} title="Pending Deposits" action="3 active" />
          <StatusList
            items={[
              ["USDT TRC20", "19/20 confirmations", "text-[var(--gold)]"],
              ["ETH ERC20", "Node sync validating", "text-[var(--cyan)]"],
              ["XRP", "Destination tag matched", "text-[var(--green)]"]
            ]}
          />
        </Panel>
        <Panel>
          <SectionHeader icon={ArrowUpRight} title="Withdraw Crypto" action="Secure" />
          <div className="mt-4 space-y-3">
            {["Saved beneficiary wallet", "Email verification", "Withdrawal fee preview", "Admin approval option"].map(
              (item) => (
                <ToggleRow key={item} label={item} enabled />
              )
            )}
          </div>
          <button className="premium-button mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-semibold">
            <ShieldAlert size={17} />
            Security Confirmation
          </button>
        </Panel>
        <Panel>
          <SectionHeader icon={Landmark} title="Beneficiaries" action="Manage" />
          <div className="mt-4 space-y-3">
            {[
              ["Treasury Cold Vault", "BTC · bc1q...8k2m"],
              ["Ops Stablecoin Desk", "USDT TRC20 · TM6e...qR4p"],
              ["Executive Wallet", "ETH · 0x89...dA91"]
            ].map(([name, meta]) => (
              <div
                key={name}
                className="flex items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3"
              >
                <BadgeCheck className="text-[var(--green)]" size={18} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{name}</p>
                  <p className="truncate text-xs text-[var(--muted)]">{meta}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </>
  );
}

function InvestmentSection() {
  return (
    <>
      <section className="grid gap-4 lg:grid-cols-5">
        {investmentPlans.map((plan) => (
          <div
            key={plan.name}
            className="glass rounded-lg p-4 transition hover:-translate-y-1"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">{plan.name}</p>
              <Star style={{ color: plan.accent }} size={18} />
            </div>
            <p className="mt-5 text-3xl font-semibold" style={{ color: plan.accent }}>
              {plan.roi}
            </p>
            <p className="text-xs text-[var(--muted)]">Daily ROI</p>
            <div className="mt-5 space-y-2 text-sm">
              <PlanLine label="Duration" value={plan.duration} />
              <PlanLine label="Minimum" value={plan.min} />
              <PlanLine label="Maximum" value={plan.max} />
            </div>
            <div className="mt-5 h-2 rounded-full bg-[var(--surface-muted)]">
              <div
                className="h-2 rounded-full"
                style={{ width: plan.capacity, background: plan.accent }}
              />
            </div>
            <button className="ghost-button mt-5 h-10 w-full rounded-md text-sm font-semibold">
              Activate Plan
            </button>
          </div>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Panel>
          <SectionHeader icon={Timer} title="Active Investments" action="Reinvest" />
          <div className="mt-4 overflow-x-auto hide-scrollbar">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="text-xs uppercase text-[var(--muted)]">
                <tr>
                  <th className="py-3">Plan</th>
                  <th>Principal</th>
                  <th>Daily ROI</th>
                  <th>Maturity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {[
                  ["VIP Plan", "$520,000", "$21,840", "28 days", "Active"],
                  ["Gold Plan", "$74,000", "$1,924", "11 days", "Active"],
                  ["Silver Plan", "$18,500", "$333", "Completed", "Reinvest"]
                ].map((row) => (
                  <tr key={row[0]} className="text-[var(--muted)]">
                    <td className="py-4 font-semibold text-[var(--text)]">{row[0]}</td>
                    <td>{row[1]}</td>
                    <td className="text-[var(--green)]">{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>
                      <span className="rounded-full bg-[rgba(34,197,94,0.12)] px-2 py-1 text-xs text-[var(--green)]">
                        {row[4]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel>
          <SectionHeader icon={RefreshCw} title="Completed Investments" action="12" />
          <div className="mt-4 space-y-3">
            {[
              ["Platinum Cycle", "$182,400 profit", "Reinvested"],
              ["Gold Treasury", "$33,210 profit", "Paid out"],
              ["Starter Batch", "$1,084 profit", "Archived"]
            ].map(([name, profit, status]) => (
              <div
                key={name}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{name}</p>
                  <span className="text-xs text-[var(--muted)]">{status}</span>
                </div>
                <p className="mt-2 text-sm text-[var(--green)]">{profit}</p>
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </>
  );
}

function MarketSection() {
  return (
    <>
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel>
          <SectionHeader icon={Globe2} title="Real-Time Crypto Markets" action="WebSocket" />
          <MarketTable />
        </Panel>
        <Panel>
          <SectionHeader icon={Gauge} title="Fear & Greed" action="72" />
          <div className="mt-5 grid place-items-center">
            <div className="relative grid h-52 w-52 place-items-center rounded-full border border-[rgba(247,201,72,0.26)] bg-[conic-gradient(from_180deg,var(--green),var(--gold),var(--red),var(--green))] p-4">
              <div className="grid h-full w-full place-items-center rounded-full bg-[var(--surface-strong)] text-center">
                <div>
                  <p className="text-5xl font-semibold text-[var(--gold)]">72</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">Greed</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <MiniStat label="Trading Volume" value="$183.2B" />
            <MiniStat label="Market Cap" value="$3.42T" />
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Panel>
          <SectionHeader icon={TrendingUp} title="Top Gainers" action="+24h" />
          <StatusList
            items={[
              ["BNB", "+5.11%", "text-[var(--green)]"],
              ["BTC", "+4.22%", "text-[var(--green)]"],
              ["ETH", "+2.91%", "text-[var(--green)]"]
            ]}
          />
        </Panel>
        <Panel>
          <SectionHeader icon={TrendingDown} title="Top Losers" action="-24h" />
          <StatusList
            items={[
              ["SOL", "-1.38%", "text-[var(--red)]"],
              ["LTC", "-0.42%", "text-[var(--red)]"],
              ["XRP", "-0.08%", "text-[var(--red)]"]
            ]}
          />
        </Panel>
        <Panel>
          <SectionHeader icon={Newspaper} title="Crypto News Feed" action="Curated" />
          <div className="mt-4 space-y-3">
            {[
              "ETF inflows lift institutional BTC demand",
              "Ethereum restaking TVL expands across L2s",
              "Stablecoin payment rails accelerate treasury adoption"
            ].map((item) => (
              <div
                key={item}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </>
  );
}

function TransactionSection() {
  const histories = [
    ["Deposit history", "$512,884.20", "326 records", ArrowDownLeft],
    ["Withdrawal history", "$126,430.00", "98 records", ArrowUpRight],
    ["Bonus history", "$18,420.00", "42 records", Sparkles],
    ["Referral earnings", "$42,905.50", "516 records", Users],
    ["Profit history", "$203,205.24", "1,204 records", TrendingUp]
  ] as const;

  return (
    <>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {histories.map(([label, value, meta, Icon]) => (
          <Panel key={label}>
            <Icon className="text-[var(--gold)]" size={20} />
            <p className="mt-4 text-sm text-[var(--muted)]">{label}</p>
            <p className="mt-1 text-xl font-semibold">{value}</p>
            <p className="mt-2 text-xs text-[var(--muted)]">{meta}</p>
          </Panel>
        ))}
      </section>

      <Panel>
        <SectionHeader icon={CreditCard} title="Transaction Center" action="CSV · PDF" />
        <div className="mt-4 overflow-x-auto hide-scrollbar">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-[var(--muted)]">
              <tr>
                <th className="py-3">Type</th>
                <th>Asset</th>
                <th>Amount</th>
                <th>Value</th>
                <th>Status</th>
                <th>Time</th>
                <th className="text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[...transactions, ...transactions].map((transaction, index) => (
                <tr key={`${transaction.type}-${transaction.time}-${index}`} className="text-[var(--muted)]">
                  <td className="py-4 font-semibold text-[var(--text)]">{transaction.type}</td>
                  <td>{transaction.asset}</td>
                  <td
                    className={
                      transaction.direction === "up"
                        ? "text-[var(--green)]"
                        : "text-[var(--red)]"
                    }
                  >
                    {transaction.amount}
                  </td>
                  <td>{transaction.value}</td>
                  <td>{transaction.status}</td>
                  <td>{transaction.time}</td>
                  <td className="text-right">
                    <button className="ghost-button inline-grid h-9 w-9 place-items-center rounded-md">
                      <Download size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function ReferralSection() {
  return (
    <>
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Panel>
          <SectionHeader icon={UserPlus} title="Referral Program" action="Multi-level" />
          <div className="mt-4 rounded-lg border border-[rgba(247,201,72,0.24)] bg-[rgba(247,201,72,0.08)] p-4">
            <p className="text-sm text-[var(--muted)]">Unique referral link</p>
            <div className="mt-3 flex flex-col gap-3 rounded-md border border-[var(--border)] bg-[rgba(0,0,0,0.14)] p-3 sm:flex-row sm:items-center">
              <code className="min-w-0 flex-1 truncate text-sm text-[var(--gold)]">
                https://cryptovault.pro/r/alex-vip-8291
              </code>
              <button className="ghost-button flex h-9 items-center justify-center gap-2 rounded-md px-3 text-sm">
                <Copy size={15} />
                Copy
              </button>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <MiniStat label="Referral Earnings" value="$42,905.50" />
            <MiniStat label="Active Referrals" value="1,482" />
            <MiniStat label="Conversion Rate" value="18.4%" />
          </div>
        </Panel>

        <Panel>
          <SectionHeader icon={Users} title="Commission Levels" action="Settings" />
          <StatusList
            items={[
              ["Level 1", "8% commission", "text-[var(--gold)]"],
              ["Level 2", "4% commission", "text-[var(--cyan)]"],
              ["Level 3", "2% commission", "text-[var(--green)]"]
            ]}
          />
        </Panel>
      </section>

      <Panel>
        <SectionHeader icon={Star} title="Referral Leaderboard" action="This month" />
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            ["01", "Maya Chen", "$18,240", "342 referrals"],
            ["02", "Omar Ellis", "$14,880", "288 referrals"],
            ["03", "Ava Martins", "$12,540", "241 referrals"]
          ].map(([rank, name, earnings, refs]) => (
            <div
              key={rank}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[rgba(247,201,72,0.16)] text-sm font-semibold text-[var(--gold)]">
                  {rank}
                </span>
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-xs text-[var(--muted)]">{refs}</p>
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-[var(--green)]">{earnings}</p>
            </div>
          ))}
        </div>
      </Panel>
    </>
  );
}

function ProfileSection() {
  return (
    <>
      <section className="grid gap-4 xl:grid-cols-[380px_minmax(0,1fr)]">
        <Panel>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(135deg,var(--gold),var(--cyan))] text-xl font-bold text-[#07111f]">
              AV
            </div>
            <div>
              <p className="text-xl font-semibold">Alex Vanguard</p>
              <p className="text-sm text-[var(--muted)]">VIP Investor · Tier 3 KYC</p>
            </div>
          </div>
          <div className="mt-5 space-y-3 text-sm">
            <PlanLine label="Email" value="alex@cryptovault.pro" />
            <PlanLine label="Phone" value="+1 415 555 0198" />
            <PlanLine label="Country" value="United States" />
            <PlanLine label="Referral ID" value="alex-vip-8291" />
          </div>
        </Panel>

        <Panel>
          <SectionHeader icon={Settings} title="Account Settings" action="Profile" />
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {[
              ["Personal information", UserCheck],
              ["Change password", KeyRound],
              ["Security settings", ShieldCheck],
              ["Notification settings", Bell],
              ["Wallet management", Wallet],
              ["KYC uploads", Upload],
              ["Linked bank accounts", Landmark],
              ["Device tracking", Smartphone]
            ].map(([label, Icon]) => {
              const SettingIcon = Icon as LucideIcon;

              return (
                <button
                  key={label as string}
                  className="ghost-button flex h-12 items-center gap-3 rounded-md px-3 text-left text-sm"
                >
                  <SettingIcon size={17} />
                  {label as string}
                </button>
              );
            })}
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Panel>
          <SectionHeader icon={ShieldCheck} title="Security" action="Hardened" />
          <div className="mt-4 space-y-3">
            {[
              "Two-factor authentication",
              "Withdrawal email verification",
              "Encrypted wallet storage",
              "CSRF and XSS protection",
              "Rate limiting"
            ].map((item) => (
              <ToggleRow key={item} label={item} enabled />
            ))}
          </div>
        </Panel>
        <Panel>
          <SectionHeader icon={Activity} title="Login History" action="IP tracking" />
          <StatusList
            items={[
              ["Chrome · New York", "Active now", "text-[var(--green)]"],
              ["Safari · Lagos", "Yesterday", "text-[var(--muted)]"],
              ["Edge · London", "2 days ago", "text-[var(--muted)]"]
            ]}
          />
        </Panel>
        <Panel>
          <SectionHeader icon={Bell} title="Notifications" action="Push + Email" />
          <div className="mt-4 space-y-3">
            {["Deposit alerts", "Withdrawal alerts", "Admin announcements", "Investment maturity alerts"].map(
              (item) => (
                <ToggleRow key={item} label={item} enabled />
              )
            )}
          </div>
        </Panel>
      </section>
    </>
  );
}

function AdminSection() {
  const management = [
    ["User Management", "View, edit, suspend, delete, KYC verify", Users],
    ["Balance Management", "Increase, decrease, bonuses, audit log", CircleDollarSign],
    ["Deposit Management", "Approve, reject, track confirmations", ArrowDownLeft],
    ["Withdrawal Management", "Approve, reject, bulk approval, monitor", ArrowUpRight],
    ["Investment Management", "Plans, ROI, pause, lifecycle controls", TrendingUp],
    ["Referral Management", "Commissions, analytics, payouts", UserPlus],
    ["Content Management", "Homepage, banners, FAQ, blog, testimonials", Newspaper],
    ["Security Center", "RBAC, activity logs, anti-fraud monitoring", ShieldAlert]
  ] as const;

  return (
    <>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {adminStats.map(([label, value, delta]) => (
          <Panel key={label}>
            <p className="text-sm text-[var(--muted)]">{label}</p>
            <p className="mt-3 text-2xl font-semibold">{value}</p>
            <p className="mt-2 text-xs text-[var(--green)]">{delta}</p>
          </Panel>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_390px]">
        <Panel>
          <SectionHeader icon={ShieldCheck} title="Admin Operations" action="Role-based" />
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {management.map(([title, description, Icon]) => (
              <div
                key={title}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-md bg-[rgba(47,128,255,0.14)] text-[var(--cyan)]">
                    <Icon size={18} />
                  </div>
                  <p className="font-semibold">{title}</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <SectionHeader icon={Activity} title="Admin Activity Log" action="Audit" />
          <div className="mt-4 space-y-3">
            {[
              ["KYC approved", "user_48291 · 2 min"],
              ["Balance credited", "$7,820 ROI · 8 min"],
              ["Withdrawal rejected", "risk flag · 22 min"],
              ["Plan paused", "Silver Plan · 41 min"]
            ].map(([action, meta]) => (
              <div
                key={action}
                className="flex items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3"
              >
                <CheckCircle2 className="text-[var(--green)]" size={18} />
                <div>
                  <p className="text-sm font-semibold">{action}</p>
                  <p className="text-xs text-[var(--muted)]">{meta}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <Panel>
        <SectionHeader icon={BarChart3} title="Live Analytics" action="Enterprise" />
        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <PerformanceGraph compact />
          <div className="space-y-3">
            {[
              ["Anti-fraud monitoring", "No critical alerts"],
              ["Device tracking", "12 new devices"],
              ["IP tracking", "4 high-risk attempts"],
              ["JWT sessions", "31,882 active"],
              ["Redis queues", "Healthy"]
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-sm"
              >
                <span className="text-[var(--muted)]">{label}</span>
                <span className="font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </>
  );
}

function AuthPanel({
  authMode,
  onAuthModeChange
}: {
  authMode: string;
  onAuthModeChange: (mode: string) => void;
}) {
  return (
    <Panel>
      <SectionHeader icon={LockKeyhole} title="Secure Access" action={authMode} />
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
        {authTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onAuthModeChange(tab)}
            className={`h-9 shrink-0 rounded-md px-3 text-xs font-semibold transition ${
              authMode === tab
                ? "bg-[rgba(247,201,72,0.16)] text-[var(--gold)]"
                : "bg-[var(--surface-muted)] text-[var(--muted)]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        <input
          suppressHydrationWarning
          className="h-11 w-full rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm outline-none placeholder:text-[var(--muted)]"
          placeholder={authMode === "KYC" ? "Legal full name" : "Email address"}
        />
        {authMode === "Register" ? (
          <input
            suppressHydrationWarning
            className="h-11 w-full rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm outline-none placeholder:text-[var(--muted)]"
            placeholder="Referral code or registration link"
          />
        ) : null}
        <input
          suppressHydrationWarning
          className="h-11 w-full rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm outline-none placeholder:text-[var(--muted)]"
          placeholder={
            authMode === "2FA"
              ? "Authenticator code"
              : authMode === "Verify"
                ? "Email verification code"
                : authMode === "Forgot"
                  ? "Recovery email"
                  : authMode === "KYC"
                    ? "Government ID number"
                    : "Password"
          }
          type={authMode === "Login" || authMode === "Register" ? "password" : "text"}
        />
      </div>

      <button className="premium-button mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-semibold">
        <ShieldCheck size={17} />
        Continue Securely
      </button>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="ghost-button flex h-10 items-center justify-center gap-2 rounded-md text-sm">
          <Globe2 size={16} />
          Google
        </button>
        <button className="ghost-button flex h-10 items-center justify-center gap-2 rounded-md text-sm">
          <Smartphone size={16} />
          Apple
        </button>
      </div>
    </Panel>
  );
}

function NotificationPanel() {
  return (
    <Panel>
      <SectionHeader icon={Bell} title="Notification Center" action="5 new" />
      <div className="mt-4 space-y-3">
        {[
          ["Deposit alert", "25,000 USDT confirmed", "text-[var(--green)]"],
          ["Withdrawal alert", "BTC request awaiting email", "text-[var(--gold)]"],
          ["Admin announcement", "New VIP ROI window opened", "text-[var(--cyan)]"],
          ["Maturity alert", "Gold plan completes in 11 days", "text-[var(--violet)]"]
        ].map(([title, detail, color]) => (
          <div
            key={title}
            className="flex gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3"
          >
            <span className={`mt-1 h-2.5 w-2.5 rounded-full ${color.replace("text", "bg")}`} />
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-1 text-xs text-[var(--muted)]">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SecurityOpsPanel() {
  return (
    <Panel>
      <SectionHeader icon={ShieldAlert} title="Risk Controls" action="Live" />
      <div className="mt-4 space-y-3">
        {[
          ["Role permissions", "Admin · Analyst · Support"],
          ["Rate limiting", "1,200 req/min"],
          ["Wallet encryption", "AES-256 envelope"],
          ["Anti-fraud score", "Low risk"]
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 text-sm">
            <span className="text-[var(--muted)]">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon;
  const toneColor = {
    gold: "text-[var(--gold)] bg-[rgba(247,201,72,0.13)]",
    blue: "text-[var(--cyan)] bg-[rgba(38,230,255,0.12)]",
    green: "text-[var(--green)] bg-[rgba(34,197,94,0.12)]",
    red: "text-[var(--red)] bg-[rgba(251,113,133,0.12)]",
    violet: "text-[var(--violet)] bg-[rgba(139,92,246,0.12)]"
  }[metric.tone];

  return (
    <div className="glass stat-glow rounded-lg p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[var(--muted)]">{metric.label}</p>
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${toneColor}`}>
          <Icon size={19} />
        </span>
      </div>
      <p className="mt-5 text-2xl font-semibold">{metric.value}</p>
      <p className="mt-2 text-xs text-[var(--muted)]">{metric.delta}</p>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <section className="glass rounded-lg p-4">{children}</section>;
}

function SectionHeader({
  icon: Icon,
  title,
  action
}: {
  icon: LucideIcon;
  title: string;
  action: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--gold)]">
          <Icon size={18} />
        </span>
        <h3 className="truncate text-base font-semibold">{title}</h3>
      </div>
      <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs text-[var(--muted)]">
        {action}
      </span>
    </div>
  );
}

function MiniLineChart() {
  return (
    <svg viewBox="0 0 360 120" className="h-28 w-full" role="img" aria-label="Vault health chart">
      <defs>
        <linearGradient id="miniGradient" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#f7c948" />
          <stop offset="55%" stopColor="#26e6ff" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
      {[20, 50, 80].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="360"
          y2={y}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
      ))}
      <path
        className="spark-line"
        d="M2 88 C 38 70, 46 78, 74 58 S 132 46, 158 61 S 214 82, 238 42 S 304 22, 358 34"
        fill="none"
        stroke="url(#miniGradient)"
        strokeLinecap="round"
        strokeWidth="5"
      />
    </svg>
  );
}

function PerformanceGraph({ compact = false }: { compact?: boolean }) {
  const bars = [46, 68, 54, 82, 74, 94, 63, 87, 78, 98, 88, 110];

  return (
    <div className={`${compact ? "" : "mt-5"} min-h-[260px]`}>
      <div className="flex items-end justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4">
        {bars.map((height, index) => (
          <div key={`bar-${index}`} className="flex flex-1 flex-col items-center gap-3">
            <div className="flex h-44 w-full items-end">
              <div
                className="bar-rise w-full rounded-t-md bg-[linear-gradient(180deg,var(--gold),var(--cyan))]"
                style={{
                  height,
                  animationDelay: `${index * 70}ms`,
                  opacity: 0.82
                }}
              />
            </div>
            <span className="text-[10px] text-[var(--muted)]">
              {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][index]}
            </span>
          </div>
        ))}
      </div>
      {!compact ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <MiniStat label="Profit/Loss" value="+$203.2K" />
          <MiniStat label="ROI Velocity" value="3.84% avg" />
          <MiniStat label="Matured Plans" value="42 cycles" />
        </div>
      ) : null}
    </div>
  );
}

function MarketTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mt-4 overflow-x-auto hide-scrollbar">
      <table className="w-full min-w-[540px] text-left text-sm">
        <thead className="text-xs uppercase text-[var(--muted)]">
          <tr>
            <th className="py-3">Asset</th>
            <th>Price</th>
            <th>24h</th>
            {!compact ? <th>Volume</th> : null}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {marketAssets.map((asset) => (
            <tr key={asset.symbol}>
              <td className="py-4">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-[#07111f]"
                    style={{ background: asset.accent }}
                  >
                    {asset.symbol}
                  </span>
                  <div>
                    <p className="font-semibold">{asset.name}</p>
                    <p className="text-xs text-[var(--muted)]">{asset.symbol}</p>
                  </div>
                </div>
              </td>
              <td className="font-semibold">{asset.price}</td>
              <td
                className={
                  asset.direction === "up" ? "text-[var(--green)]" : "text-[var(--red)]"
                }
              >
                {asset.change}
              </td>
              {!compact ? <td className="text-[var(--muted)]">{asset.volume}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TransactionRow({ transaction }: { transaction: Transaction }) {
  const isUp = transaction.direction === "up";

  return (
    <div className="flex items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3">
      <span
        className={`grid h-10 w-10 place-items-center rounded-md ${
          isUp
            ? "bg-[rgba(34,197,94,0.12)] text-[var(--green)]"
            : "bg-[rgba(251,113,133,0.12)] text-[var(--red)]"
        }`}
      >
        {isUp ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-sm font-semibold">{transaction.type}</p>
          <p className={isUp ? "text-sm text-[var(--green)]" : "text-sm text-[var(--red)]"}>
            {transaction.amount}
          </p>
        </div>
        <div className="mt-1 flex items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <p className="truncate">{transaction.asset}</p>
          <p>{transaction.status}</p>
        </div>
      </div>
    </div>
  );
}

function QRCodeMock() {
  const cells = Array.from({ length: 100 }, (_, index) => {
    const row = Math.floor(index / 10);
    const column = index % 10;
    const finder =
      (row < 3 && column < 3) ||
      (row < 3 && column > 6) ||
      (row > 6 && column < 3);
    return finder || (index * 7 + row * 3 + column) % 4 !== 0;
  });

  return (
    <div className="mt-5 grid place-items-center">
      <div className="rounded-lg bg-white p-3 shadow-2xl">
        <div className="grid h-52 w-52 grid-cols-10 gap-1">
          {cells.map((active, index) => (
            <span
              key={index}
              className={`rounded-[2px] ${active ? "bg-[#07111f]" : "bg-white"}`}
            />
          ))}
        </div>
      </div>
      <p className="mt-4 max-w-full truncate font-mono text-xs text-[var(--muted)]">
        bc1q9x7um4cryptovault8k2m
      </p>
    </div>
  );
}

function StatusList({
  items
}: {
  items: readonly (readonly [string, string, string])[];
}) {
  return (
    <div className="mt-4 space-y-3">
      {items.map(([label, value, color]) => (
        <div
          key={label}
          className="flex items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-sm"
        >
          <span className="font-semibold">{label}</span>
          <span className={color}>{value}</span>
        </div>
      ))}
    </div>
  );
}

function ToggleRow({ label, enabled }: { label: string; enabled: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-sm">
      <span>{label}</span>
      <span
        className={`flex h-6 w-11 items-center rounded-full p-1 transition ${
          enabled ? "justify-end bg-[rgba(34,197,94,0.28)]" : "justify-start bg-[var(--surface-muted)]"
        }`}
      >
        <span className="h-4 w-4 rounded-full bg-white" />
      </span>
    </div>
  );
}

function PlanLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[var(--muted)]">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-lg font-semibold">{value}</p>
    </div>
  );
}
