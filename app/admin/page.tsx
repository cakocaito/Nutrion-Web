"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { listarConvites, gerarConvite, Convite } from "@/lib/admin";

function fmt(date: string) {
  return new Date(date).toLocaleDateString("pt-BR");
}

/* ── Icons ── */
function KeyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="M21 2l-9.6 9.6" />
      <path d="M15.5 7.5l3 3L22 7l-3-3" />
    </svg>
  );
}

function HomeIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#0f62ac" : "#6b7280"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f25050" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </svg>
  );
}

/* ── Sidebar ── */
function AdminSidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const router = useRouter();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-full flex-col border-r border-[#0f62ac]/10 bg-white transition-all duration-300 ${collapsed ? "w-[68px]" : "w-[240px]"}`}
    >
      <div className="flex h-[64px] items-center gap-3 border-b border-[#0f62ac]/10 px-4">
        <div className="flex size-[36px] shrink-0 items-center justify-center rounded-md bg-[#0f62ac]">
          <span className="text-xs font-bold text-white">uff</span>
        </div>
        {!collapsed && (
          <span className="font-[family-name:var(--font-heading)] text-[15px] font-bold text-[#2e2e2e]">
            NutriSec UFF
          </span>
        )}
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        <NavItem icon={<HomeIcon active />} label="Painel Admin" active collapsed={collapsed} onClick={() => router.push("/admin")} />
        <NavItem icon={<SettingsIcon />} label="Perfil" collapsed={collapsed} onClick={() => router.push("/perfil")} />
      </nav>

      <div className="mb-4 flex flex-col gap-1 border-t border-[#0f62ac]/10 px-3 pt-4">
        <NavItem icon={<LogoutIcon />} label="Sair" collapsed={collapsed} danger onClick={handleLogout} />
      </div>

      <button
        onClick={onToggle}
        className="absolute -right-3 top-[76px] flex size-6 items-center justify-center rounded-full border border-[#0f62ac]/20 bg-white text-[#6b7280] shadow-sm"
        aria-label="Toggle sidebar"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          {collapsed ? <polyline points="9 18 15 12 9 6" /> : <polyline points="15 18 9 12 15 6" />}
        </svg>
      </button>
    </aside>
  );
}

function NavItem({
  icon,
  label,
  active,
  collapsed,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed: boolean;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors ${
        active
          ? "bg-[#0f62ac]/8 text-[#0f62ac]"
          : danger
            ? "text-[#f25050] hover:bg-[#f25050]/5"
            : "text-[#6b7280] hover:bg-gray-50"
      } ${collapsed ? "justify-center" : ""}`}
      title={collapsed ? label : undefined}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </button>
  );
}

/* ── Status badge ── */
function StatusBadge({ convite }: { convite: Convite }) {
  if (convite.usado) {
    return (
      <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-500">
        Usado
      </span>
    );
  }
  if (convite.expirado) {
    return (
      <span className="inline-flex items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-600">
        Expirado
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-[11px] font-semibold text-green-600">
      Válido
    </span>
  );
}

/* ── Page ── */
export default function AdminPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [convites, setConvites] = useState<Convite[]>([]);
  const [loading, setLoading] = useState(true);
  const [validadeDias, setValidadeDias] = useState("7");
  const [gerando, setGerando] = useState(false);
  const [codigoGerado, setCodigoGerado] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    if (user.role !== "Admin") {
      router.replace("/home");
      return;
    }
    carregar();
  }, [user]);

  async function carregar() {
    setLoading(true);
    try {
      const lista = await listarConvites();
      setConvites(lista);
    } catch {
      // silently ignore
    } finally {
      setLoading(false);
    }
  }

  async function gerar() {
    const dias = parseInt(validadeDias, 10);
    if (isNaN(dias) || dias < 1) {
      setErro("Informe um número de dias válido.");
      return;
    }
    setGerando(true);
    setErro(null);
    setCodigoGerado(null);
    try {
      const res = await gerarConvite(dias);
      setCodigoGerado(res.codigo);
      await carregar();
    } catch (e: unknown) {
      setErro(e instanceof Error ? e.message : "Erro ao gerar convite.");
    } finally {
      setGerando(false);
    }
  }

  function copiar() {
    if (!codigoGerado) return;
    navigator.clipboard.writeText(codigoGerado);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  const validos = convites.filter((c) => c.valido).length;
  const usados = convites.filter((c) => c.usado).length;

  return (
    <div className="flex min-h-screen bg-[#f8fafb]">
      <div className="hidden lg:block">
        <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      </div>

      <div className={`flex flex-1 flex-col transition-all duration-300 ${collapsed ? "lg:ml-[68px]" : "lg:ml-[240px]"}`}>
        {/* Top bar */}
        <header className="flex h-[64px] items-center border-b border-[#e5eaf0] bg-white px-4 sm:px-6 lg:px-8">
          <h1 className="font-[family-name:var(--font-heading)] text-[18px] font-bold text-[#2e2e2e]">
            Painel Administrativo
          </h1>
          <div className="ml-auto text-[13px] text-[#6b7280]">
            {user?.nomeCompleto?.split(" ")[0]}
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Resumo */}
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:w-[480px]">
            <div className="rounded-2xl border border-[#e5eaf0] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9ca3af]">Total</p>
              <p className="mt-1 text-[28px] font-bold leading-none text-[#2e2e2e]">{convites.length}</p>
            </div>
            <div className="rounded-2xl border border-[#e5eaf0] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9ca3af]">Válidos</p>
              <p className="mt-1 text-[28px] font-bold leading-none text-green-600">{validos}</p>
            </div>
            <div className="rounded-2xl border border-[#e5eaf0] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9ca3af]">Usados</p>
              <p className="mt-1 text-[28px] font-bold leading-none text-[#9ca3af]">{usados}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
            {/* Gerar convite */}
            <div className="rounded-2xl border border-[#e5eaf0] bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <KeyIcon />
                <h2 className="text-[15px] font-bold text-[#2e2e2e]">Gerar Convite</h2>
              </div>

              <label className="mb-1 block text-[12px] font-semibold text-[#6b7280] uppercase tracking-wide">
                Validade (dias)
              </label>
              <input
                type="number"
                min={1}
                max={365}
                value={validadeDias}
                onChange={(e) => setValidadeDias(e.target.value)}
                className="mb-4 w-full rounded-xl border border-[#d1d9e0] px-3 py-2.5 text-[14px] text-[#2e2e2e] outline-none focus:border-[#0f62ac] focus:ring-2 focus:ring-[#0f62ac]/10"
              />

              {erro && (
                <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-[13px] text-red-600">{erro}</p>
              )}

              <button
                onClick={gerar}
                disabled={gerando}
                className="w-full rounded-xl bg-[#0f62ac] py-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {gerando ? "Gerando..." : "Gerar Código"}
              </button>

              {codigoGerado && (
                <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-green-600">
                    Código gerado
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="flex-1 font-mono text-[20px] font-bold tracking-widest text-[#2e2e2e]">
                      {codigoGerado}
                    </span>
                    <button
                      onClick={copiar}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                        copiado
                          ? "bg-green-200 text-green-700"
                          : "bg-white text-[#6b7280] hover:bg-gray-50 border border-[#d1d9e0]"
                      }`}
                    >
                      {copiado ? <CheckIcon /> : <CopyIcon />}
                      {copiado ? "Copiado" : "Copiar"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Lista de convites */}
            <div className="rounded-2xl border border-[#e5eaf0] bg-white p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[15px] font-bold text-[#2e2e2e]">Convites</h2>
                <button
                  onClick={carregar}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium text-[#6b7280] hover:bg-gray-50"
                >
                  <RefreshIcon />
                  Atualizar
                </button>
              </div>

              {loading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 animate-pulse rounded-xl bg-[#f0f4f8]" />
                  ))}
                </div>
              ) : convites.length === 0 ? (
                <p className="text-center text-[13px] text-[#9ca3af] py-8">Nenhum convite gerado ainda.</p>
              ) : (
                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {convites.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-3 rounded-xl border border-[#e5eaf0] px-4 py-3"
                    >
                      <span className="flex-1 font-mono text-[14px] font-semibold tracking-widest text-[#2e2e2e]">
                        {c.codigo}
                      </span>
                      <StatusBadge convite={c} />
                      <div className="hidden text-right sm:block">
                        {c.usado && c.usadoPor ? (
                          <p className="text-[11px] text-[#6b7280]">{c.usadoPor.split(" ")[0]}</p>
                        ) : (
                          <p className="text-[11px] text-[#9ca3af]">expira {fmt(c.dataExpiracao)}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
