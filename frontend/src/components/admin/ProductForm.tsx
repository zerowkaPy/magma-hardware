import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, AlertCircle, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { Product, ProductCategory, SpecItem } from '../../types';
import { createProduct } from '../../api/product';
import axios from "axios";

const CATEGORIES: { label: string; value: ProductCategory }[] = [
  { label: 'Відеокарти (GPU)', value: 'gpu' },
  { label: 'Процесори (CPU)', value: 'cpu' },
  { label: 'Материнські плати', value: 'motherboard' },
  { label: 'Оперативна пам’ять', value: 'ram' },
  { label: 'Накопичувачі', value: 'storage' },
  { label: 'Охолодження', value: 'cooling' },
  { label: 'Блоки живлення', value: 'power' },
  { label: 'Корпуси', value: 'case' },
  { label: 'Готові ПК', value: 'prebuilt' },
  { label: 'Периферія', value: 'peripherals' },
];

interface ProductFormProps {
  onSuccess?: (createdProduct: Product) => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<ProductCategory>('gpu');
  
  const [price, setPrice] = useState<string>('');
  const [originalPrice, setOriginalPrice] = useState<string>('');
  const [stockQuantity, setStockQuantity] = useState<string>('10');
  const [rating, setRating] = useState<string>('5');
  const [reviewCount, setReviewCount] = useState<string>('0');
  const [discountPercentage, setDiscountPercentage] = useState<string>('');

  const [description, setDescription] = useState('');

  const [images, setImages] = useState<string[]>(['']);
  const [highlights, setHighlights] = useState<string[]>(['']);
  const [specs, setSpecs] = useState<SpecItem[]>([{ name: '', value: '' }]);

  const [isFeatured, setIsFeatured] = useState(false);
  const [isPopular, setIsPopular] = useState(false);
  const [isNew, setIsNew] = useState(true);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
    setSlug(generatedSlug);
  };

  const handleIntegerInput = (val: string, setter: (v: string) => void) => {
    if (val === '') {
      setter('');
      return;
    }
    const parsed = Math.max(0, Math.floor(Number(val)));
    if (!isNaN(parsed)) {
      setter(String(parsed));
    }
  };

  const handleRatingInput = (val: string) => {
    if (val === '') {
      setRating('');
      return;
    }
    let parsed = Number(val);
    if (isNaN(parsed)) return;
    if (parsed < 0) parsed = 0;
    if (parsed > 5) parsed = 5;
    setRating(String(parsed));
  };

  const handleArrayChange = (
    index: number,
    val: string,
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const updated = [...state];
    updated[index] = val;
    setState(updated);
  };

  const addArrayField = (
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setState([...state, '']);
  };

  const removeArrayField = (
    index: number,
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (state.length <= 1) return;
    setState(state.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index: number, key: 'name' | 'value', val: string) => {
    const updated = [...specs];
    updated[index][key] = val;
    setSpecs(updated);
  };

  const addSpecField = () => setSpecs([...specs, { name: '', value: '' }]);
  const removeSpecField = (index: number) => {
    if (specs.length <= 1) return;
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const filteredImages = images.filter((img) => img.trim() !== '');
    if (filteredImages.length === 0) {
      setErrorMsg('Вкажіть хоча б одно посилання на зображення товару.');
      return;
    }

    const numPrice = Math.floor(Number(price) || 0);
    const numOriginalPrice = originalPrice !== '' ? Math.floor(Number(originalPrice)) : undefined;
    const numStock = Math.max(0, Math.floor(Number(stockQuantity) || 0));
    const numRating = Math.min(5, Math.max(0, Number(rating) || 0));
    const numReviews = Math.max(0, Math.floor(Number(reviewCount) || 0));

    let calcDiscount: number | undefined = undefined;
    if (discountPercentage !== '') {
      calcDiscount = Math.min(100, Math.max(0, Math.floor(Number(discountPercentage))));
    } else if (numOriginalPrice && numOriginalPrice > numPrice) {
      calcDiscount = Math.round(((numOriginalPrice - numPrice) / numOriginalPrice) * 100);
    }

    const payload = {
      slug: slug || `product-${Date.now()}`,
      name,
      brand,
      category,
      price: numPrice,
      originalPrice: numOriginalPrice,
      inStock: numStock > 0,
      stockQuantity: numStock,
      rating: numRating,
      reviewCount: numReviews,
      images: filteredImages,
      description,
      highlights: highlights.filter((h) => h.trim() !== ''),
      specs: specs.filter((s) => s.name.trim() !== '' && s.value.trim() !== ''),
      isFeatured,
      isPopular,
      isNew,
      discountPercentage: calcDiscount,
    };

    try {
      setLoading(true);
      const created = await createProduct(payload as any);
      setSuccessMsg(`Товар "${created.name}" успішно створено!`);
      
      if (onSuccess) onSuccess(created);

      setName('');
      setSlug('');
      setBrand('');
      setPrice('');
      setOriginalPrice('');
      setStockQuantity('10');
      setRating('5');
      setReviewCount('0');
      setDiscountPercentage('');
      setDescription('');
      setImages(['']);
      setHighlights(['']);
      setSpecs([{ name: '', value: '' }]);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const data = err.response?.data;
        if (Array.isArray(data?.detail)) {
          setErrorMsg(data.detail.map((e: any) => `${e.loc.join(".")}: ${e.msg}`).join("\n"));
        } else {
          setErrorMsg(data?.detail ?? err.message);
        }
      } else {
        setErrorMsg("Помилка при додаванні товару");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-gray-200">
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <div className="text-sm whitespace-pre-line">{errorMsg}</div>
        </motion.div>
      )}

      {successMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <div className="text-sm font-medium">{successMsg}</div>
        </motion.div>
      )}

      <div className="bg-obsidian-850/90 border border-obsidian-750 p-6 rounded-2xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-magma-amber" /> Основна інформація
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Назва товару *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={handleNameChange}
              placeholder="ASRock ROG Strix RTX 4090..."
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Slug (URL адреса) *
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="rtx-4090-asrock-rog"
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Бренд *</label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="ASUS, Intel, Corsair..."
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Категорія *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategory)}
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Опис *</label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Детальний опис специфікацій та переваг..."
            className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors resize-y"
          />
        </div>
      </div>

      <div className="bg-obsidian-850/90 border border-obsidian-750 p-6 rounded-2xl space-y-4">
        <h3 className="text-lg font-bold text-white">Ціна, Склад та Оцінки</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Поточна ціна ($) * (ціле)
            </label>
            <input
              type="number"
              step="1"
              min="0"
              required
              value={price}
              onChange={(e) => handleIntegerInput(e.target.value, setPrice)}
              placeholder="1599"
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Стара ціна ($) (ціле)
            </label>
            <input
              type="number"
              step="1"
              min="0"
              value={originalPrice}
              onChange={(e) => handleIntegerInput(e.target.value, setOriginalPrice)}
              placeholder="1799"
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Знижка (%)
            </label>
            <input
              type="number"
              step="1"
              min="0"
              max="100"
              value={discountPercentage}
              onChange={(e) => handleIntegerInput(e.target.value, setDiscountPercentage)}
              placeholder="Напр. 15"
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Кількість на складі *
            </label>
            <input
              type="number"
              step="1"
              required
              min="0"
              value={stockQuantity}
              onChange={(e) => handleIntegerInput(e.target.value, setStockQuantity)}
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              Рейтинг товару (0–5) *
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              required
              value={rating}
              onChange={(e) => handleRatingInput(e.target.value)}
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
              К-сть відгуків / Переглядів
            </label>
            <input
              type="number"
              step="1"
              min="0"
              value={reviewCount}
              onChange={(e) => handleIntegerInput(e.target.value, setReviewCount)}
              className="w-full bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-magma-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-2">
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input
              type="checkbox"
              checked={isNew}
              onChange={(e) => setIsNew(e.target.checked)}
              className="w-4 h-4 rounded border-obsidian-700 bg-obsidian-900 text-magma-500 focus:ring-magma-500"
            />
            <span>Позначка "Новинка" (isNew)</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input
              type="checkbox"
              checked={isPopular}
              onChange={(e) => setIsPopular(e.target.checked)}
              className="w-4 h-4 rounded border-obsidian-700 bg-obsidian-900 text-magma-500 focus:ring-magma-500"
            />
            <span>Популярний товар (isPopular)</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 rounded border-obsidian-700 bg-obsidian-900 text-magma-500 focus:ring-magma-500"
            />
            <span>Рекомендований (isFeatured)</span>
          </label>
        </div>
      </div>

      <div className="bg-obsidian-850/90 border border-obsidian-750 p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Зображення (URL)</h3>
          <button
            type="button"
            onClick={() => addArrayField(images, setImages)}
            className="text-xs font-mono flex items-center gap-1 text-magma-amber hover:underline"
          >
            <Plus className="w-3.5 h-3.5" /> Додати URL
          </button>
        </div>

        {images.map((img, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="url"
              required={idx === 0}
              value={img}
              onChange={(e) => handleArrayChange(idx, e.target.value, images, setImages)}
              placeholder="https://images.unsplash.com/photo-..."
              className="flex-1 bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            />
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayField(idx, images, setImages)}
                className="p-2.5 text-gray-400 hover:text-red-400 bg-obsidian-900 rounded-xl border border-obsidian-750 hover:border-red-500/30 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-obsidian-850/90 border border-obsidian-750 p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Ключові особливості (Highlights)</h3>
          <button
            type="button"
            onClick={() => addArrayField(highlights, setHighlights)}
            className="text-xs font-mono flex items-center gap-1 text-magma-amber hover:underline"
          >
            <Plus className="w-3.5 h-3.5" /> Додати пункт
          </button>
        </div>

        {highlights.map((h, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={h}
              onChange={(e) => handleArrayChange(idx, e.target.value, highlights, setHighlights)}
              placeholder="Наприклад: DLSS 3.5 support, 24GB GDDR6X..."
              className="flex-1 bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            />
            {highlights.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayField(idx, highlights, setHighlights)}
                className="p-2.5 text-gray-400 hover:text-red-400 bg-obsidian-900 rounded-xl border border-obsidian-750 hover:border-red-500/30 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-obsidian-850/90 border border-obsidian-750 p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Специфікації (Specs)</h3>
          <button
            type="button"
            onClick={addSpecField}
            className="text-xs font-mono flex items-center gap-1 text-magma-amber hover:underline"
          >
            <Plus className="w-3.5 h-3.5" /> Додати характеристику
          </button>
        </div>

        {specs.map((spec, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              placeholder="Назва (Пам'ять)"
              value={spec.name}
              onChange={(e) => handleSpecChange(idx, 'name', e.target.value)}
              className="w-1/3 bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            />
            <input
              type="text"
              placeholder="Значення (24 GB GDDR6X)"
              value={spec.value}
              onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
              className="flex-1 bg-obsidian-900 border border-obsidian-750 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-magma-500 transition-colors"
            />
            {specs.length > 1 && (
              <button
                type="button"
                onClick={() => removeSpecField(idx)}
                className="p-2.5 text-gray-400 hover:text-red-400 bg-obsidian-900 rounded-xl border border-obsidian-750 hover:border-red-500/30 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl bg-magma-gradient font-bold text-white hover:shadow-magma-md transition-all active:scale-[0.99] border border-magma-500/50 flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Збереження товару...
          </>
        ) : (
          'Опублікувати товар'
        )}
      </button>
    </form>
  );
};