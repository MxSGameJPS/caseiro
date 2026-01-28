"use client";
import { useState, useEffect } from "react";
import styles from "./ProductModal.module.css";

export default function ProductModal({
  isOpen,
  onClose,
  product,
  onSave,
  categories,
}) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    categoryId: "",
    image: "",
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description || "",
        categoryId:
          product.raw?.category_item?.id_store_category_item ||
          categories[0]?.id,
        image:
          product.image?.replace(
            "https://saipos-estatico.s3.amazonaws.com/",
            "",
          ) || "",
      });
    } else {
      // Reset para novo
      setFormData({
        name: "",
        price: "",
        description: "",
        categoryId: categories[0]?.id || "",
        image: "",
      });
    }
  }, [product, categories, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Constrói objeto estilo Saipos/JSON
    const payload = {
      desc_store_item: formData.name,
      detail: formData.description,
      img_path: formData.image,
      price: parseFloat(formData.price),
      category_item: {
        id_store_category_item: parseInt(formData.categoryId),
        desc_store_category_item:
          categories.find((c) => c.id == formData.categoryId)?.name || "Geral",
        order: 0,
      },
    };

    if (product) {
      payload.id_store_item = product.id;
    }

    onSave(payload);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>{product ? "Editar Prato" : "Adicionar Novo Prato"}</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.group}>
            <label>Nome do Prato</label>
            <input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div className={styles.row}>
            <div className={styles.group}>
              <label>Preço (R$)</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.group}>
              <label>Categoria</label>
              <select
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({ ...formData, categoryId: e.target.value })
                }
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.group}>
            <label>Descrição</label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className={styles.group}>
            <label>Link da Imagem (S3 Path ou URL)</label>
            <input
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              placeholder="ex: uploads/burger.jpg"
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancelBtn}
            >
              Cancelar
            </button>
            <button type="submit" className={styles.saveBtn}>
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
