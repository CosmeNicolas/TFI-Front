import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PieInstitucional } from "@/components/layout/pie-institucional";

describe("PieInstitucional", () => {
    it("identifica la institución y el sistema", () => {
      render(<PieInstitucional />);

      expect(
        screen.getByText("Policía Tucumán — Departamento de Comunicaciones."),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Sistema de gestión de recursos y actas."),
      ).toBeInTheDocument();
    });
}); 
