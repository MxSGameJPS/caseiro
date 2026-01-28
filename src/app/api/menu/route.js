import { NextResponse } from "next/server";
import { MenuService } from "@/services/menuService";

export async function GET() {
  try {
    const menu = await MenuService.getMenuStructure();
    const banners = await MenuService.getBanners();

    return NextResponse.json({
      success: true,
      data: {
        banners,
        categories: menu,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Falha ao carregar cardápio" },
      { status: 500 },
    );
  }
}
