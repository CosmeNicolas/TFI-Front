import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EncabezadoInstitucional } from "@/components/layout/encabezado-institucional";

describe("EncabezadoInstitucional", () => {
      it("camino exitoso: identifica el sistema y muestra la navegación", () => {
      render(<EncabezadoInstitucional />);

      expect(screen.getByText("Policía Tucumán")).toBeInTheDocument();
      expect(
        screen.getByText("Departamento de Comunicaciones"),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Comisarías" })).toHaveAttribute(
        "href",
        "/comisarias",
      );
    });

  it("caso límite: no muestra métricas ni datos de negocio inventados", () => {
    const { container } = render(<EncabezadoInstitucional />);

    expect(container.textContent).not.toMatch(/1[.,]234/);
    expect(screen.queryByText(/dashboard/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /iniciar sesión/i }),
    ).toBeNull();
  });
});
