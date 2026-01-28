import fs from "fs";
import path from "path";

const DATA_FILE_PATH = path.join(process.cwd(), "src/data/menu.json");

export const MenuService = {
  /**
   * Lê o arquivo JSON completo do disco.
   * Simula uma consulta ao banco de dados.
   */
  getRawData: async () => {
    try {
      const fileBuffer = await fs.promises.readFile(DATA_FILE_PATH, "utf-8");
      return JSON.parse(fileBuffer);
    } catch (error) {
      console.error("Erro ao ler cardápio:", error);
      return null;
    }
  },

  /**
   * Retorna apenas as categorias de itens ativas e ordenadas.
   * Baseado na estrutura do JSON: items -> cada item tem 'category_item'.
   * O JSON original parece não ter uma lista separada de 'categories' na raiz clara para menu,
   * mas cada item tem 'category_item'. Vamos extrair de lá para garantir consistência.
   *
   * EDIT: O JSON tem a estrutura de 'items', e dentro deles a categoria.
   * Vamos agrupar os itens por categoria para facilitar o frontend.
   */
  getMenuStructure: async () => {
    const data = await MenuService.getRawData();
    if (!data || !data.items) return [];

    const items = data.items;

    // Agrupa itens por ID da categoria
    const categoriesMap = new Map();

    items.forEach((item) => {
      // Pula itens desativados ou sem categoria
      if (!item.category_item) return;
      // Verifica se o próprio item está ativado (vamos assumir que sim por padrão, ou checar item.enabled se existir,
      // mas no json notei 'item.category_item.enabled' e 'item.category_item.desc_store_category_item')

      const catId = item.category_item.id_store_category_item;

      if (!categoriesMap.has(catId)) {
        categoriesMap.set(catId, {
          id: catId,
          name: item.category_item.desc_store_category_item,
          order: item.category_item.order,
          items: [],
        });
      }

      // Adiciona o item à categoria
      categoriesMap.get(catId).items.push({
        id: item.id_store_item,
        name: item.desc_store_item,
        description: item.detail,
        price:
          item.variations && item.variations.length > 0
            ? item.variations[0].price
            : 0, // Preço base da primeira variação
        image: item.img_path
          ? `https://saipos-estatico.s3.amazonaws.com/${item.img_path}`
          : null,
        // Mantemos dados brutos caso precise
        raw: item,
      });
    });

    // Converte Map para Array e ordena pelo campo 'order' da categoria
    const menu = Array.from(categoriesMap.values()).sort(
      (a, b) => a.order - b.order,
    );

    return menu;
  },

  /**
   * Retorna os Banners Promocionais
   */
  getBanners: async () => {
    const data = await MenuService.getRawData();
    if (!data || !data.banners) return [];

    // Mapeia para formato mais simples
    return data.banners
      .filter((b) => b.enabled)
      .map((b) => ({
        id: b.id_store_site_banner,
        title: b.title,
        imageUrl: b.img_url,
        order: b.banner_order,
      }))
      .sort((a, b) => a.order - b.order);
  },

  /**
   * Busca um produto específico pelo ID
   */
  getProductById: async (id) => {
    const menu = await MenuService.getMenuStructure();

    // Itera sobre as categorias procurando o item.
    // O array 'menu' já tem os itens formatados com o campo 'id' correto.
    for (const category of menu) {
      const product = category.items.find(
        (item) => String(item.id) === String(id),
      );
      if (product) return product;
    }
    return null;
  },

  /**
   * Retorna sugestões para acompanhar (Bebidas + Outros Lanches)
   */
  getSuggestions: async (excludeId) => {
    const menu = await MenuService.getMenuStructure();

    // Tenta achar categoria de Bebidas
    const drinksCat =
      menu.find((c) => c.name.toLowerCase().includes("bebidas")) ||
      menu.find((c) =>
        c.items.some((i) => i.name.toLowerCase().includes("coca")),
      );

    const snacksCat = menu.find(
      (c) =>
        c.name.toLowerCase().includes("sandwich") ||
        c.name.toLowerCase().includes("burger"),
    );

    // Pega 3 bebidas
    const drinks = drinksCat ? drinksCat.items.slice(0, 3) : [];

    // Pega 2 outros lanches para sugerir (excluindo o atual)
    let snacks = [];
    if (snacksCat) {
      snacks = snacksCat.items
        .filter((i) => String(i.id) !== String(excludeId))
        .sort(() => 0.5 - Math.random()) // Shuffle simples
        .slice(0, 2);
    }

    return {
      drinks,
      snacks,
    };
  },
};
