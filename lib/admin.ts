import { apiFetch } from "./api";

export interface Convite {
  id: number;
  codigo: string;
  dataCriacao: string;
  dataExpiracao: string;
  usado: boolean;
  expirado: boolean;
  valido: boolean;
  usadoPor: string | null;
  dataUso: string | null;
}

export async function listarConvites(): Promise<Convite[]> {
  return apiFetch("/api/admin/convites");
}

export async function gerarConvite(
  validadeDias: number
): Promise<{ codigo: string; dataExpiracao: string }> {
  return apiFetch(`/api/admin/convites?validadeDias=${validadeDias}`, {
    method: "POST",
  });
}
