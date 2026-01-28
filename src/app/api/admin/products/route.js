import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Caminho absoluto para o arquivo JSON
const DATA_FILE_PATH = path.join(process.cwd(), "src/data/menu.json");

// Helper para ler dados
async function getData() {
  const fileBuffer = await fs.promises.readFile(DATA_FILE_PATH, "utf-8");
  return JSON.parse(fileBuffer);
}

// Helper para salvar dados
async function saveData(data) {
  await fs.promises.writeFile(
    DATA_FILE_PATH,
    JSON.stringify(data, null, 2),
    "utf-8",
  );
}

export async function POST(request) {
  try {
    const newItem = await request.json();
    const data = await getData();

    // Gera ID único simples (timestamp)
    newItem.id_store_item = Date.now();
    newItem.created_at = new Date().toISOString();

    // Adicione campos padrão se faltar
    if (!newItem.variations) {
      newItem.variations = [{ price: parseFloat(newItem.price || 0) }];
    }

    // Adiciona ao início da lista
    data.items.unshift(newItem);

    await saveData(data);
    return NextResponse.json({ success: true, item: newItem });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function DELETE(request) {
  try {
    const { id } = await request.json();
    const data = await getData();

    // Filtra removendo o item
    const initialLength = data.items.length;
    data.items = data.items.filter(
      (item) => String(item.id_store_item) !== String(id),
    );

    if (data.items.length === initialLength) {
      return NextResponse.json(
        { success: false, error: "Item não encontrado" },
        { status: 404 },
      );
    }

    await saveData(data);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function PUT(request) {
  try {
    const updatedItem = await request.json();
    const data = await getData();

    const index = data.items.findIndex(
      (item) =>
        String(item.id_store_item) === String(updatedItem.id_store_item),
    );

    if (index === -1) {
      return NextResponse.json(
        { success: false, error: "Item não encontrado" },
        { status: 404 },
      );
    }

    // Mescla dados existentes com novos
    data.items[index] = { ...data.items[index], ...updatedItem };

    // Garante estrutura de preço
    if (updatedItem.price !== undefined) {
      if (!data.items[index].variations) data.items[index].variations = [{}];
      data.items[index].variations[0].price = parseFloat(updatedItem.price);
    }

    await saveData(data);
    return NextResponse.json({ success: true, item: data.items[index] });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
