import { NextResponse } from "next/server";
import { MenuService } from "@/services/menuService";

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const product = await MenuService.getProductById(id);

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Produto não encontrado" },
        { status: 404 },
      );
    }

    // Busca sugestões (cross-sell)
    const suggestions = await MenuService.getSuggestions(id);

    return NextResponse.json({
      success: true,
      data: {
        product,
        suggestions,
      },
    });
  } catch (error) {
    console.error("Erro na API de produto:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno" },
      { status: 500 },
    );
  }
}
