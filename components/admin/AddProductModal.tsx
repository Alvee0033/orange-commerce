"use client";

import React, { useState, useRef } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Package, 
  Plus, 
  Image as ImageIcon, 
  Tag, 
  Smartphone, 
  DollarSign, 
  Layers,
  CheckCircle2,
  X,
  Upload,
  CloudUpload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import Image from 'next/image';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddProductModal = ({ isOpen, onClose }: AddProductModalProps) => {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    category: 'Mobiles',
    price: '',
    stock: '',
    image: '',
    description: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File too large", { description: "Please upload an image smaller than 5MB" });
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        setFormData(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setPreview(null);
    setFormData(prev => ({ ...prev, image: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success("Product added successfully!", {
        description: `${formData.name} is now live in your store.`,
        icon: <CheckCircle2 className="text-green-500" />
      });
      onClose();
      setPreview(null);
      setFormData({
        name: '',
        brand: '',
        category: 'Mobiles',
        price: '',
        stock: '',
        image: '',
        description: ''
      });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[650px] p-0 overflow-hidden border-none bg-neutral-50 shadow-2xl">
        <div className="bg-primary p-6 text-white relative flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <Package size={22} />
            </div>
            <div>
              <DialogTitle className="text-xl font-heading font-extrabold tracking-tight">Add New Product</DialogTitle>
              <DialogDescription className="text-white/70 text-xs font-medium">Create a stunning listing for your shop</DialogDescription>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full"
          >
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Upload Area */}
            <div className="col-span-1 md:col-span-2 space-y-3">
              <Label className="text-[10px] font-black uppercase text-gray tracking-widest flex items-center gap-1.5 ml-1">
                <ImageIcon size={12} className="text-primary" /> Product Media
              </Label>
              
              <div 
                onClick={() => !preview && fileInputRef.current?.click()}
                className={`relative h-56 rounded-3xl border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-3 group
                  ${preview 
                    ? 'border-primary/20 bg-white' 
                    : 'border-border bg-white hover:border-primary hover:bg-primary/5'}`}
              >
                <AnimatePresence mode="wait">
                  {preview ? (
                    <motion.div 
                      key="preview"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-0 p-4"
                    >
                      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
                        <Image 
                          src={preview} 
                          alt="Preview" 
                          fill 
                          className="object-contain bg-muted"
                        />
                        <button 
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeImage(); }}
                          className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-xl shadow-lg hover:bg-red-600 transition-colors z-10"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center text-center px-6"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <CloudUpload size={28} />
                      </div>
                      <div className="mt-4">
                        <p className="text-sm font-bold text-dark italic">Click to upload product image</p>
                        <p className="text-[10px] text-gray mt-1 font-medium">PNG, JPG or WebP (Max. 5MB)</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef} 
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 }
                }
              }}
              className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[
                { id: 'name', label: 'Product Name', icon: Tag, placeholder: 'e.g. iPhone 15 Pro Max', colSpan: true },
                { id: 'brand', label: 'Brand', icon: Smartphone, placeholder: 'e.g. Apple' },
                { id: 'category', label: 'Category', icon: Layers, type: 'select', options: ['Mobiles', 'Laptops', 'Tablets', 'Smart Watch', 'Headphones', 'Accessories'] },
                { id: 'price', label: 'Price (৳)', icon: DollarSign, type: 'number', placeholder: 'e.g. 145000' },
                { id: 'stock', label: 'Stock Quantity', icon: Package, type: 'number', placeholder: 'e.g. 50' },
                { id: 'description', label: 'Detailed Description', type: 'textarea', placeholder: 'Highlight key features, technical specs, and what makes this product special...', colSpan: true },
              ].map((field) => (
                <motion.div 
                  key={field.id}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className={field.colSpan ? 'col-span-1 md:col-span-2 space-y-2' : 'space-y-2'}
                >
                  <Label className="text-[10px] font-black uppercase text-gray tracking-widest flex items-center gap-1.5 ml-1">
                    {field.icon && <field.icon size={12} className="text-primary" />} {field.label}
                  </Label>
                  
                  {field.type === 'select' ? (
                    <select 
                      name={field.id}
                      value={(formData as any)[field.id]}
                      onChange={handleChange}
                      className="w-full h-12 rounded-xl border border-border bg-white px-3 text-sm font-medium focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm"
                    >
                      {field.options?.map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                  ) : field.type === 'textarea' ? (
                    <Textarea 
                      name={field.id}
                      value={(formData as any)[field.id]}
                      onChange={handleChange}
                      placeholder={field.placeholder} 
                      className="rounded-2xl border-border bg-white resize-none shadow-sm min-h-[100px]"
                    />
                  ) : (
                    <Input 
                      name={field.id}
                      type={field.type || 'text'}
                      value={(formData as any)[field.id]}
                      onChange={handleChange}
                      placeholder={field.placeholder} 
                      className={`h-12 rounded-xl border-border bg-white focus:ring-primary shadow-sm ${field.id === 'price' ? 'font-black text-primary' : ''}`}
                      required={field.id !== 'description'}
                    />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </form>

        <DialogFooter className="p-8 pt-4 bg-white border-t border-border mt-0">
          <Button 
            type="button" 
            variant="ghost" 
            onClick={onClose}
            className="font-bold text-gray uppercase tracking-widest text-[10px] h-12 px-8"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={loading}
            className="bg-primary hover:bg-primary-dark font-black tracking-widest uppercase text-xs h-12 px-10 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-70"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Uploading...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <CloudUpload size={18} strokeWidth={3} />
                Publish Product
              </div>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductModal;

