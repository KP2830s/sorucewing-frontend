"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowPathIcon, XMarkIcon } from "@heroicons/react/24/outline";

type City = {
  id: string | number;
  city: string;
};

type Product = {
  id: string | number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  city?: string;
};

const API_BASE = "http://localhost:5001";

function useDebounced<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// Skeleton Loader Component
const ProductSkeleton = () => (
  <div className="animate-pulse border border-gray-200 rounded-xl p-4 bg-white">
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
    <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
    <div className="h-3 bg-gray-200 rounded w-2/3 mb-4"></div>
    <div className="flex justify-between items-center">
      <div className="h-6 bg-gray-200 rounded w-16"></div>
      <div className="flex space-x-2">
        <div className="h-8 w-16 bg-gray-200 rounded-md"></div>
        <div className="h-8 w-16 bg-gray-200 rounded-md"></div>
      </div>
    </div>
  </div>
);

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "";

  const [cities, setCities] = useState<City[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounced(search, 400);
  const [location, setLocation] = useState<string>("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 9; // Better for grid

  // Fetch data
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const [citiesRes, productsRes] = await Promise.all([
          fetch(`${API_BASE}/api/citys`),
          fetch(`${API_BASE}/api/product`),
        ]);
        const citiesJ = await citiesRes.json();
        const productsJ = await productsRes.json();

        const citiesJson = citiesJ.data || citiesJ.allcities || citiesJ;
        const productsJson = productsJ.data || productsJ;

        const normalizedCities: City[] = Array.isArray(citiesJson)
          ? citiesJson.map((c: any, i: number) => ({
            id: c._id ?? c.id ?? i,
            city: c.city?.city ?? c.city ?? c.name ?? "Unknown",
          }))
          : [];

        const normalizedProducts: Product[] = Array.isArray(productsJson)
          ? productsJson.map((p: any, i: number) => ({
            id: p._id ?? p.id ?? i,
            name: p.ProductName ?? p.productName ?? p.name ?? "Unknown",
            brand:
              typeof p.brand === "object"
                ? p.brand.name ?? p.brand.brandName ?? ""
                : p.brand ?? "",
            category:
              typeof p.category === "object"
                ? p.category.name ?? ""
                : p.category ?? "",
            price: Number(p.price) || 0,
            stock: Number(p.stock ?? 0),
            city:
              typeof p.city === "object"
                ? p.city.city ?? p.city.name ?? ""
                : p.city ?? "",
          }))
          : [];

        setCities(normalizedCities);
        setProducts(normalizedProducts);
      } catch (e: any) {
        setError(e.message ?? "Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const allBrands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.brand && set.add(String(p.brand)));
    return Array.from(set).sort();
  }, [products]);

  const filtered = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory =
        !categoryFromUrl ||
        p.category.toLowerCase() === categoryFromUrl.toLowerCase();

      const matchSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term);

      const matchCity =
        !location ||
        (p.city && p.city.toLowerCase() === location.toLowerCase());

      const matchBrand =
        selectedBrands.length === 0 || selectedBrands.includes(p.brand);

      return matchCategory && matchSearch && matchCity && matchBrand;
    });
  }, [products, debouncedSearch, location, selectedBrands, categoryFromUrl]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  useEffect(() => setPage(1), [debouncedSearch, location, selectedBrands, categoryFromUrl]);

  function toggleBrand(b: string) {
    setSelectedBrands((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    );
  }

  function clearFilters() {
    setSearch("");
    setLocation("");
    setSelectedBrands([]);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                <span>Home</span>
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link href="/products" className="text-blue-600 hover:text-blue-800 font-medium">
                Products
              </Link>
            </li>
            {categoryFromUrl && (
              <>
                <li className="text-gray-400">/</li>
                <li className="text-gray-900 font-medium">{categoryFromUrl}</li>
              </>
            )}
          </ol>
        </nav>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900 mb-8"
        >
          {categoryFromUrl ? `${categoryFromUrl} Products` : "All Products"}
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-6"
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
              {(search || location || selectedBrands.length > 0) && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <XMarkIcon className="h-4 w-4" />
                  Clear
                </button>
              )}
            </div>

            {/* Search */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Product, brand, category..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <svg
                  className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Location */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Cities</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.city}>
                    {c.city}
                  </option>
                ))}
              </select>
            </div>

            {/* Brands */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Brands</label>
                <span className="text-xs text-gray-500">{selectedBrands.length} selected</span>
              </div>
              <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                {allBrands.length === 0 ? (
                  <p className="text-sm text-gray-500">No brands available</p>
                ) : (
                  allBrands.map((brand) => (
                    <label key={brand} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 truncate flex-1">{brand}</span>
                    </label>
                  ))
                )}
              </div>
            </div>
          </motion.aside>

          {/* Product Grid */}
          <section className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            ) : error ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center"
              >
                <p className="text-red-700 font-medium">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 flex items-center gap-2 mx-auto text-sm text-red-600 hover:text-red-800"
                >
                  <ArrowPathIcon className="h-4 w-4" />
                  Retry
                </button>
              </motion.div>
            ) : (
              <>
                {paged.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white rounded-2xl shadow-sm p-12 text-center"
                  >
                    <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                    <p className="mt-2 text-gray-500">Try adjusting your filters</p>
                    <button
                      onClick={clearFilters}
                      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      Clear Filters
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                      <AnimatePresence mode="popLayout">
                        {paged.map((p) => (
                          <motion.div
                            key={p.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            whileHover={{ y: -8 }}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
                          >
                            <div className="p-5">
                              <div className="flex justify-between items-start">
                                <div>
                                  <Link
                                    href={`/products/${p.id}`}
                                    className="font-semibold text-gray-900 hover:text-blue-600 line-clamp-1"
                                  >
                                    {p.name}
                                  </Link>
                                  <p className="text-sm text-gray-500 mt-1">{p.brand}</p>
                                </div>
                                <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                                  {p.category}
                                </span>
                              </div>

                              <div className="mt-4 flex items-center text-sm text-gray-600">
                                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {p.city || "—"}
                              </div>

                              <div className="mt-4 flex justify-between items-center">
                                <div>
                                  <p className="text-lg font-bold text-gray-900">
                                    {p.price.toLocaleString(undefined, {
                                      style: "currency",
                                      currency: "USD",
                                    })}
                                  </p>
                                  <p className="text-xs text-gray-500">In stock: {p.stock}</p>
                                </div>
                                <div className="flex space-x-2">
                                  {/* <button
                                    onClick={() => alert(`Buying: ${p.name}`)}
                                    className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                                  >
                                    Buy
                                  </button>
                                  <button
                                    onClick={() => alert(`Selling: ${p.name}`)}
                                    className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition"
                                  >
                                    Sell
                                  </button> */}
                                  {/* // Inside the product card mapping */}
                                  <Link
                                    href={`/from?action=buy&id=${p.id}`}
                                    className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
                                  >
                                    Buy
                                  </Link>
                                  <Link
                                    href={`/from?action=sell&id=${p.id}`}
                                    className="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition"
                                  >
                                    Sell
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex justify-center mt-8">
                        <div className="inline-flex rounded-md shadow-sm" role="group">
                          <button
                            onClick={() => setPage(Math.max(1, page - 1))}
                            disabled={page === 1}
                            className={`px-4 py-2 text-sm font-medium rounded-l-lg ${page === 1
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-white text-gray-700 hover:bg-gray-50"
                              } border border-gray-200`}
                          >
                            Prev
                          </button>
                          {[...Array(totalPages)].map((_, i) => {
                            const pageNum = i + 1;
                            return (
                              <button
                                key={pageNum}
                                onClick={() => setPage(pageNum)}
                                className={`px-4 py-2 text-sm font-medium ${page === pageNum
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-50"
                                  } border-t border-b border-gray-200 ${i === 0 ? "border-l" : ""
                                  }`}
                              >
                                {pageNum}
                              </button>
                            );
                          })}
                          <button
                            onClick={() => setPage(Math.min(totalPages, page + 1))}
                            disabled={page === totalPages}
                            className={`px-4 py-2 text-sm font-medium rounded-r-lg ${page === totalPages
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-white text-gray-700 hover:bg-gray-50"
                              } border border-gray-200`}
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}