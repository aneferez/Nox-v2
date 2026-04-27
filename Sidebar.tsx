import { Home, Bell, Calendar, X } from "lucide-react";
import { motion } from "framer-motion";
import NoxIcon from "./NoxIcon";

export type ViewType = "home" | "reminders" | "timeline";

type Props = {
  view: ViewType;
  setView: (v: ViewType) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
};

export default function Sidebar({ view, setView, open, setOpen }: Props) {
  const Item = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: any;
    label: string;
    value: ViewType;
  }) => (
    <button
      onClick={() => {
        setView(value);
        setOpen(false);
      }}
      className={`flex items-center gap-3 p-3 rounded-lg w-full ${
        view === value
          ? "bg-purple-600 text-white"
          : "text-gray-400 hover:bg-zinc-800"
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <>
      {/* DESKTOP */}
      <div className="hidden md:flex flex-col w-64 bg-zinc-950 border-r border-zinc-800 p-6">

        {/* 🔥 LOGO */}
        <div className="flex items-center gap-2 mb-8">
          <NoxIcon size={30} />
          <h1 className="text-xl font-bold text-purple-500">NOX</h1>
        </div>

        <nav className="flex flex-col gap-3">
          <Item icon={Home} label="Home" value="home" />
          <Item icon={Bell} label="Reminders" value="reminders" />
          <Item icon={Calendar} label="Timeline" value="timeline" />
        </nav>
      </div>

      {/* MOBILE DRAWER */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setOpen(false)}
          />

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            className="fixed top-0 left-0 w-64 h-full bg-zinc-950 p-6 z-50"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <NoxIcon size={26} />
                <h2 className="text-purple-500 text-lg">NOX</h2>
              </div>

              <button onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>

            <nav className="flex flex-col gap-3">
              <Item icon={Home} label="Home" value="home" />
              <Item icon={Bell} label="Reminders" value="reminders" />
              <Item icon={Calendar} label="Timeline" value="timeline" />
            </nav>
          </motion.div>
        </>
      )}
    </>
  );
}