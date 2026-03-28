"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import productsData from '@/data/products.json';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AddProductModal from '@/components/admin/AddProductModal';

const AdminProducts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProducts = productsData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...new Set(productsData.map(p => p.category))];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-dark tracking-tight">
            Inventory <span className="text-primary text-xl">Management</span>
          </h1>
          <p className="text-gray text-sm font-medium mt-1">Total {productsData.length} products available in your store.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="font-bold border-border hover:bg-muted text-gray uppercase tracking-wider text-[10px] h-10 px-6">
            Export CSV
          </Button>
          <Button 
            className="bg-primary hover:bg-primary-dark font-bold shadow-lg shadow-primary/20 h-10 px-6 uppercase tracking-wider text-[10px]"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} className="mr-2" /> Add New Product
          </Button>
        </div>
      </div>

      <AddProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Filters Area */}
      <div className="bg-white p-4 rounded-2xl border border-border shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input 
            placeholder="Search products by name or brand..." 
            className="pl-10 h-11 border-border focus:ring-primary focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter size={18} className="text-gray" />
          <select 
            className="h-11 border border-border rounded-lg bg-white px-4 text-sm font-medium text-dark focus:ring-1 focus:ring-primary outline-none min-w-[160px]"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30">
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider w-[80px]">Image</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.slice(0, 10).map((product) => (
                <tr key={product.id} className="hover:bg-muted/10 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="relative w-12 h-12 rounded-lg bg-muted overflow-hidden border border-border">
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-300" 
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-dark truncate max-w-[200px]">{product.name}</span>
                        <Link href={`/products/${product.id}`} target="_blank">
                          <ExternalLink size={12} className="text-gray hover:text-primary" />
                        </Link>
                      </div>
                      <p className="text-[10px] text-gray uppercase font-bold tracking-tighter">{product.brand}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-gray bg-muted/50 px-2 py-1 rounded-md">{product.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-dark">৳{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-bold ${product.stock < 5 ? 'text-red-500' : 'text-dark'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${
                      product.stock > 0 
                        ? 'border-green-200 bg-green-50 text-green-700' 
                        : 'border-red-200 bg-red-50 text-red-700'
                    }`}>
                      {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all" title="Edit">
                        <Edit3 size={16} />
                      </button>
                      <button className="p-2 text-gray hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                        <Trash2 size={16} />
                      </button>
                      <button className="p-2 text-gray hover:text-dark hover:bg-muted rounded-lg transition-all">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination placeholder */}
        <div className="p-6 border-t border-border flex items-center justify-between">
          <p className="text-xs font-bold text-gray uppercase tracking-widest">Showing 1-10 of {filteredProducts.length}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border" disabled>
              <ChevronLeft size={16} />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-primary bg-primary text-white font-bold">1</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border hover:bg-primary-light hover:text-primary">2</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border hover:bg-primary-light hover:text-primary">3</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg border-border">
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
