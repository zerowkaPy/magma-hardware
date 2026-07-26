import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Edit3, Trash2, Save, Loader2, AlertCircle, 
  CheckCircle2, ArrowLeft, Plus, Star, Sparkles, Image as ImageIcon
} from 'lucide-react';
import { Product, ProductCategory } from '../../types';
import { getProduct, updateProduct, deleteProduct } from '../../api/product';
import { formatCurrency } from '../../utils/formatters';
import axios from 'axios';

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

interface ProductDetailModalProps {
  slug: string | null;
  onClose: () => void;
  onProductUpdated: () => void;
  onProductDeleted: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  slug,
  onClose,
  onProductUpdated,
  onProductDeleted,
}) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Product>>({});
  
  const [formStrings, setFormStrings] = useState({
    price: '',
    originalPrice: '',
    discountPercentage: '',
    stockQuantity: '',
    rating: '',
    reviewCount: '',
  });

  const syncFormState = (data: Product) => {
    setProduct(data);
    setFormData({
      ...data,
      isNew: Boolean(data.isNew),
      isPopular: Boolean(data.isPopular),
      isFeatured: Boolean(data.isFeatured),
      inStock: (data.stockQuantity ?? 0) > 0,
      images: data.images || [],
      highlights: data.highlights || [],
      specs: data.specs || [],
    });
    setSelectedImg(0);
    
    setFormStrings({
      price: data.price !== undefined && data.price !== null ? String(Math.floor(data.price)) : '',
      originalPrice: data.originalPrice !== undefined && data.originalPrice !== null ? String(Math.floor(data.originalPrice)) : '',
      discountPercentage: data.discountPercentage !== undefined && data.discountPercentage !== null ? String(Math.floor(data.discountPercentage)) : '',
      stockQuantity: data.stockQuantity !== undefined && data.stockQuantity !== null ? String(Math.floor(data.stockQuantity)) : '0',
      rating: data.rating !== undefined && data.rating !== null ? String(data.rating) : '0',
      reviewCount: data.reviewCount !== undefined && data.reviewCount !== null ? String(Math.floor(data.reviewCount)) : '0',
    });
  };

  useEffect(() => {
    if (!slug) return;
    
    const fetchFullProduct = async () => {
      try {
        setLoading(true);
        setErrorMsg(null);
        setSuccessMsg(null);
        const data = await getProduct(slug);
        syncFormState(data);
      } catch (err: any) {
        setErrorMsg('Не вдалося завантажити детальні дані товару.');
      } finally {
        setLoading(false);
      }
    };

    fetchFullProduct();
    setIsEditing(false);
    setShowDeleteConfirm(false);
  }, [slug]);

  if (!slug) return null;

  const handleInputChange = (field: keyof Product, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNumberChange = (
    field: keyof typeof formStrings,
    productKey: keyof Product,
    rawValue: string,
    isInteger: boolean = true,
    minVal: number = 0,
    maxVal?: number
  ) => {
    if (rawValue.trim() === '') {
      setFormStrings((prev) => ({ ...prev, [field]: '' }));
      setFormData((prev) => ({ 
        ...prev, 
        [productKey]: undefined,
        ...(productKey === 'stockQuantity' ? { inStock: false } : {})
      }));
      return;
    }

    let parsed = Number(rawValue);
    if (isNaN(parsed)) return;

    if (isInteger) parsed = Math.floor(parsed);
    if (minVal !== undefined && parsed < minVal) parsed = minVal;
    if (maxVal !== undefined && parsed > maxVal) parsed = maxVal;

    setFormStrings((prev) => ({ ...prev, [field]: String(parsed) }));
    setFormData((prev) => ({ 
      ...prev, 
      [productKey]: parsed,
      ...(productKey === 'stockQuantity' ? { inStock: parsed > 0 } : {})
    }));
  };

  const handleArrayChange = (field: 'images' | 'highlights', index: number, value: string) => {
    const list = [...(formData[field] || [])];
    list[index] = value;
    setFormData((prev) => ({ ...prev, [field]: list }));
  };

  const addArrayItem = (field: 'images' | 'highlights') => {
    const list = [...(formData[field] || []), ''];
    setFormData((prev) => ({ ...prev, [field]: list }));
  };

  const removeArrayItem = (field: 'images' | 'highlights', index: number) => {
    const list = (formData[field] || []).filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, [field]: list }));
  };

  const handleSpecChange = (index: number, key: 'name' | 'value', value: string) => {
    const specs = [...(formData.specs || [])];
    specs[index] = { ...specs[index], [key]: value };
    setFormData((prev) => ({ ...prev, specs }));
  };

  const addSpecItem = () => {
    const specs = [...(formData.specs || []), { name: '', value: '' }];
    setFormData((prev) => ({ ...prev, specs }));
  };

  const removeSpecItem = (index: number) => {
    const specs = (formData.specs || []).filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, specs }));
  };

  const handleSave = async () => {
    if (!product) return;
    setSaving(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const stockQty = formStrings.stockQuantity !== '' ? Number(formStrings.stockQuantity) : (formData.stockQuantity ?? 0);
    const priceVal = formStrings.price !== '' ? Number(formStrings.price) : (formData.price ?? 0);
    const origPriceVal = formStrings.originalPrice !== '' ? Number(formStrings.originalPrice) : (formData.originalPrice ?? undefined);
    const discountVal = formStrings.discountPercentage !== '' ? Number(formStrings.discountPercentage) : (formData.discountPercentage ?? undefined);
    const ratingVal = formStrings.rating !== '' ? Number(formStrings.rating) : (formData.rating ?? 0);
    const reviewCountVal = formStrings.reviewCount !== '' ? Number(formStrings.reviewCount) : (formData.reviewCount ?? 0);

    const cleanedPayload: any = {
      ...formData,
      price: priceVal,
      originalPrice: origPriceVal,
      original_price: origPriceVal,
      discountPercentage: discountVal,
      discount_percentage: discountVal,
      stockQuantity: stockQty,
      stock_quantity: stockQty,
      inStock: stockQty > 0,
      in_stock: stockQty > 0,
      rating: ratingVal,
      reviewCount: reviewCountVal,
      review_count: reviewCountVal,
      isNew: Boolean(formData.isNew),
      is_new: Boolean(formData.isNew),
      isPopular: Boolean(formData.isPopular),
      is_popular: Boolean(formData.isPopular),
      isFeatured: Boolean(formData.isFeatured),
      is_featured: Boolean(formData.isFeatured),
      images: (formData.images || []).filter((img) => img.trim() !== ''),
      highlights: (formData.highlights || []).filter((h) => h.trim() !== ''),
      specs: (formData.specs || []).filter((s) => s.name.trim() !== '' && s.value.trim() !== ''),
    };

    if (cleanedPayload.images.length === 0) {
      setErrorMsg('Додайте хоча б одне зображення.');
      setSaving(false);
      return;
    }

    try {
      const updated = await updateProduct(product.slug, cleanedPayload);
      syncFormState(updated);
      setIsEditing(false);
      setSuccessMsg('Товар успішно оновлено!');
      onProductUpdated();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const data = err.response?.data;
        if (Array.isArray(data?.detail)) {
          setErrorMsg(data.detail.map((e: any) => `${e.loc.join('.')}: ${e.msg}`).join('\n'));
        } else {
          setErrorMsg(data?.detail ?? err.message);
        }
      } else {
        setErrorMsg('Помилка при оновленні товару.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!product) return;
    setDeleting(true);
    setErrorMsg(null);

    try {
      await deleteProduct(product.slug);
      onProductDeleted();
      onClose();
    } catch (err: any) {
      setErrorMsg('Не вдалося видалити товар.');
      setDeleting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl my-8 bg-obsidian-900 border border-obsidian-750 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-obsidian-750 bg-obsidian-850">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase bg-magma-orange/10 text-magma-amber border border-magma-orange/20 px-2.5 py-1 rounded-full">
                {product?.category || 'Деталі'}
              </span>
              <h2 className="text-lg font-bold text-white truncate max-w-md">
                {product?.name || 'Завантаження...'}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {!loading && product && !isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-obsidian-750 hover:bg-obsidian-700 text-xs font-medium text-white transition-colors border border-obsidian-650"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Редагувати
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-gray-400 hover:text-white hover:bg-obsidian-750 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-gray-200">
            {errorMsg && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div className="text-sm whitespace-pre-line">{errorMsg}</div>
              </div>
            )}

            {successMsg && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <div className="text-sm font-medium">{successMsg}</div>
              </div>
            )}

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center text-gray-400 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-magma-amber" />
                <span>Завантаження даних про товар...</span>
              </div>
            ) : product && !isEditing ? (
              /* РЕЖИМ ПЕРЕГЛЯДУ */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Галерея зображень */}
                  <div className="space-y-3">
                    <div className="aspect-square bg-obsidian-950 border border-obsidian-750 rounded-xl p-4 flex items-center justify-center">
                      {product.images && product.images.length > 0 ? (
                        <img
                          src={product.images[selectedImg] || product.images[0]}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <ImageIcon className="w-12 h-12 text-gray-600" />
                      )}
                    </div>
                    {product.images && product.images.length > 1 && (
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {product.images.map((img, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedImg(idx)}
                            className={`w-12 h-12 rounded-lg bg-obsidian-950 border p-1 shrink-0 ${
                              selectedImg === idx ? 'border-magma-500' : 'border-obsidian-750'
                            }`}
                          >
                            <img src={img} alt="" className="w-full h-full object-contain" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Основні метрики */}
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-gray-400 uppercase">{product.brand}</span>
                        {product.isNew && (
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono">NEW</span>
                        )}
                        {product.isPopular && (
                          <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-1.5 py-0.5 rounded font-mono">POPULAR</span>
                        )}
                        {product.isFeatured && (
                          <span className="text-[10px] bg-magma-amber/10 text-magma-amber border border-magma-amber/20 px-1.5 py-0.5 rounded font-mono">FEATURED</span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-white mt-1">{product.name}</h3>
                      <div className="text-xs font-mono text-gray-500 mt-0.5">Slug: {product.slug}</div>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-4 h-4 fill-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                      <span className="text-gray-400">({product.reviewCount} відгуків)</span>
                    </div>

                    <div className="flex items-center gap-6 py-3 border-y border-obsidian-800">
                      <div>
                        <div className="text-xs text-gray-400">Поточна ціна</div>
                        <div className="text-xl font-bold font-mono text-white">
                          {formatCurrency(product.price)}
                        </div>
                      </div>

                      {product.originalPrice && (
                        <div>
                          <div className="text-xs text-gray-400">Стара ціна</div>
                          <div className="text-sm font-mono text-gray-500 line-through">
                            {formatCurrency(product.originalPrice)}
                          </div>
                        </div>
                      )}

                      <div>
                        <div className="text-xs text-gray-400">Статус наявності</div>
                        <div className={`font-mono text-xs font-bold ${product.stockQuantity > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {product.stockQuantity > 0 ? `В наявності (${product.stockQuantity} шт.)` : 'Немає в наявності'}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono text-gray-400 uppercase mb-1">Опис</h4>
                      <p className="text-sm text-gray-300 leading-relaxed bg-obsidian-850 p-3 rounded-xl border border-obsidian-800">
                        {product.description || 'Опис відсутній.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                {product.highlights && product.highlights.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-gray-400 uppercase">Особливості (Highlights)</h4>
                    <ul className="list-disc list-inside text-sm text-gray-300 space-y-1 bg-obsidian-850 p-4 rounded-xl border border-obsidian-800">
                      {product.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Specs */}
                {product.specs && product.specs.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-gray-400 uppercase">Специфікації (Specs)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {product.specs.map((spec, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-obsidian-850 border border-obsidian-800 flex justify-between">
                          <span className="text-gray-400">{spec.name}:</span>
                          <span className="text-white font-semibold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* РЕЖИМ РЕДАГУВАННЯ */
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-2 border-b border-obsidian-800">
                  <span className="text-xs font-mono text-magma-amber uppercase flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Редагування всіх параметрів
                  </span>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Скасувати
                  </button>
                </div>

                {/* Назва, Slug, Бренд */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Назва</label>
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Slug</label>
                    <input
                      type="text"
                      value={formData.slug || ''}
                      onChange={(e) => handleInputChange('slug', e.target.value)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Бренд</label>
                    <input
                      type="text"
                      value={formData.brand || ''}
                      onChange={(e) => handleInputChange('brand', e.target.value)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>
                </div>

                {/* Категорія, Ціни, Знижка */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Категорія</label>
                    <select
                      value={formData.category || 'gpu'}
                      onChange={(e) => handleInputChange('category', e.target.value as ProductCategory)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-magma-500"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Ціна ($)</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={formStrings.price}
                      onChange={(e) => handleNumberChange('price', 'price', e.target.value, true, 0)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Ориг. ціна ($)</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={formStrings.originalPrice}
                      onChange={(e) => handleNumberChange('originalPrice', 'originalPrice', e.target.value, true, 0)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Знижка (%)</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      max="100"
                      value={formStrings.discountPercentage}
                      onChange={(e) => handleNumberChange('discountPercentage', 'discountPercentage', e.target.value, true, 0, 100)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>
                </div>

                {/* Склад, Рейтинг, Прапорці */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">К-сть на складі</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={formStrings.stockQuantity}
                      onChange={(e) => handleNumberChange('stockQuantity', 'stockQuantity', e.target.value, true, 0)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Рейтинг (0–5)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formStrings.rating}
                      onChange={(e) => handleNumberChange('rating', 'rating', e.target.value, false, 0, 5)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-gray-400 mb-1">К-сть відгуків</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={formStrings.reviewCount}
                      onChange={(e) => handleNumberChange('reviewCount', 'reviewCount', e.target.value, true, 0)}
                      className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-magma-500"
                    />
                  </div>
                </div>

                {/* Прапорці (isNew, isPopular, isFeatured) */}
                <div className="flex flex-wrap gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={!!formData.isNew}
                      onChange={(e) => handleInputChange('isNew', e.target.checked)}
                      className="w-4 h-4 rounded border-obsidian-700 bg-obsidian-950 text-magma-500 focus:ring-magma-500"
                    />
                    <span>Позначка "Новинка" (isNew)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={!!formData.isPopular}
                      onChange={(e) => handleInputChange('isPopular', e.target.checked)}
                      className="w-4 h-4 rounded border-obsidian-700 bg-obsidian-950 text-magma-500 focus:ring-magma-500"
                    />
                    <span>Популярний (isPopular)</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={!!formData.isFeatured}
                      onChange={(e) => handleInputChange('isFeatured', e.target.checked)}
                      className="w-4 h-4 rounded border-obsidian-700 bg-obsidian-950 text-magma-500 focus:ring-magma-500"
                    />
                    <span>Рекомендований (isFeatured)</span>
                  </label>
                </div>

                {/* Опис */}
                <div>
                  <label className="block text-xs font-mono uppercase text-gray-400 mb-1">Опис</label>
                  <textarea
                    rows={3}
                    value={formData.description || ''}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-magma-500"
                  />
                </div>

                {/* Редагування зображень */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase text-gray-400">Зображення (URL)</label>
                    <button
                      type="button"
                      onClick={() => addArrayItem('images')}
                      className="text-xs font-mono flex items-center gap-1 text-magma-amber hover:underline"
                    >
                      <Plus className="w-3 h-3" /> Додати URL
                    </button>
                  </div>
                  {(formData.images || []).map((img, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="url"
                        value={img}
                        onChange={(e) => handleArrayChange('images', idx, e.target.value)}
                        placeholder="https://..."
                        className="flex-1 bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-magma-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayItem('images', idx)}
                        className="p-2 text-gray-400 hover:text-red-400 bg-obsidian-950 rounded-xl border border-obsidian-750 hover:border-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Редагування Highlights */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase text-gray-400">Ключові особливості (Highlights)</label>
                    <button
                      type="button"
                      onClick={() => addArrayItem('highlights')}
                      className="text-xs font-mono flex items-center gap-1 text-magma-amber hover:underline"
                    >
                      <Plus className="w-3 h-3" /> Додати
                    </button>
                  </div>
                  {(formData.highlights || []).map((h, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        value={h}
                        onChange={(e) => handleArrayChange('highlights', idx, e.target.value)}
                        placeholder="Наприклад: 24GB GDDR6X..."
                        className="flex-1 bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-magma-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeArrayItem('highlights', idx)}
                        className="p-2 text-gray-400 hover:text-red-400 bg-obsidian-950 rounded-xl border border-obsidian-750 hover:border-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Редагування Specs */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase text-gray-400">Специфікації (Specs)</label>
                    <button
                      type="button"
                      onClick={addSpecItem}
                      className="text-xs font-mono flex items-center gap-1 text-magma-amber hover:underline"
                    >
                      <Plus className="w-3 h-3" /> Додати характеристику
                    </button>
                  </div>
                  {(formData.specs || []).map((spec, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Назва"
                        value={spec.name}
                        onChange={(e) => handleSpecChange(idx, 'name', e.target.value)}
                        className="w-1/3 bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-magma-500"
                      />
                      <input
                        type="text"
                        placeholder="Значення"
                        value={spec.value}
                        onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                        className="flex-1 bg-obsidian-950 border border-obsidian-750 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-magma-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeSpecItem(idx)}
                        className="p-2 text-gray-400 hover:text-red-400 bg-obsidian-950 rounded-xl border border-obsidian-750 hover:border-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-obsidian-750 bg-obsidian-850 flex items-center justify-between">
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                disabled={loading || saving}
                className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-4 h-4" /> Видалити товар
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-red-400 font-medium">Підтвердити видалення?</span>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 flex items-center gap-1"
                >
                  {deleting ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Видалити'}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1.5 rounded-lg bg-obsidian-750 text-xs text-gray-300 hover:text-white"
                >
                  Скасувати
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              {isEditing && (
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-magma-gradient text-white font-bold text-xs flex items-center gap-2 shadow-md hover:shadow-magma-sm transition-all border border-magma-500/50"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Збереження...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" /> Зберегти зміни
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};