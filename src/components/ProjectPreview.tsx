import { ArrowRight, Check } from "lucide-react";
import type { Project } from "../data/projects";
import { tech, type Tech } from "../data/tech";
import { TechIcon } from "./TechIcon";

const Bar = ({ w }: { w: string }) => <span className="block h-1.5 rounded bg-line" style={{ width: w }} />;

const Tile = ({ tech, label }: { tech: Tech; label?: string }) => (
  <div className="flex flex-col items-center gap-2">
    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-panel transition duration-300 group-hover:-translate-y-1.5">
      <TechIcon tech={tech} size={28} />
    </span>
    <span className="font-mono text-[10px] text-mute">{label ?? tech.name}</span>
  </div>
);

const Store = () => (
  <div className="w-full max-w-sm rounded-xl border border-line bg-panel p-3">
    <div className="flex items-center gap-2">
      <TechIcon tech={tech.shopify} size={18} />
      <Bar w="30%" />
    </div>
    <div className="mt-3 grid grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-1.5">
          <div className="h-16 rounded-lg bg-gradient-to-br from-blue/25 to-violet/20" />
          <Bar w="80%" />
          <Bar w="45%" />
        </div>
      ))}
    </div>
  </div>
);

const Code = () => (
  <pre className="w-full max-w-sm overflow-hidden rounded-xl border border-line bg-panel p-4 font-mono text-[11px] leading-5 text-mute">
    <span className="text-violet">Route</span>::apiResource(<span className="text-cyan">'orders'</span>,
    {"\n  OrderController::class);\n\n"}
    <span className="text-violet">public function</span>
    {" store(Request $r)\n{\n  "}
    <span className="text-violet">return</span>
    {" Order::create($r->validated());\n}"}
  </pre>
);

const Migrate = () => (
  <div className="flex items-center gap-4">
    <Tile tech={tech.magento} />
    <div className="space-y-1 text-center text-cyan">
      <ArrowRight className="mx-auto transition group-hover:translate-x-2" />
      <span className="block font-mono text-[10px] text-mute">
        products
        <br />
        metafields
      </span>
    </div>
    <Tile tech={tech.shopify} />
  </div>
);

const Flow = () => (
  <div className="flex items-center gap-2 sm:gap-3">
    <Tile tech={tech.shopify} label="event" />
    <ArrowRight size={18} className="text-mute" />
    <Tile tech={tech.cloudflare} label="process" />
    <ArrowRight size={18} className="text-mute" />
    <Tile tech={tech.slack} label="notify" />
  </div>
);

const Order = () => (
  <div className="flex items-center gap-5">
    <div className="w-32 space-y-2 rounded-2xl border border-line bg-panel p-3">
      <div className="flex items-center gap-1.5">
        <TechIcon tech={tech.react} size={14} />
        <Bar w="55%" />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-blue/25" />
          <span className="flex-1 space-y-1">
            <Bar w="90%" />
            <Bar w="50%" />
          </span>
        </div>
      ))}
    </div>
    <ArrowRight size={18} className="text-mute" />
    <div className="rounded-2xl rounded-bl-sm border border-[#25d366]/40 bg-[#25d366]/10 px-4 py-3 text-xs">
      <TechIcon tech={tech.whatsapp} size={20} />
      <p className="mt-1 flex items-center gap-1">
        New order <Check size={12} />
      </p>
    </div>
  </div>
);

const previews = { store: Store, code: Code, migrate: Migrate, flow: Flow, order: Order };

/** The project's screenshot, or an illustration until one is added. */
export function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover" />;
  }
  const Preview = previews[project.preview];
  return (
    <div aria-hidden className="grid h-full w-full place-items-center p-5">
      <Preview />
    </div>
  );
}
