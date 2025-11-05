'use client'; // 👈 THIS IS REQUIRED

import { useState, useEffect } from 'react';
import CustomerForm from './customer-form';
import SellerForm from './seller-form';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactPage() {
  const [activeForm, setActiveForm] = useState<'customer' | 'seller' | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Get in Touch</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose your role below to send us your feedback. We&apos;re here to help!
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!activeForm ? (
            <motion.div
              key="cards"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* Customer Card */}
              <motion.div
                whileHover={{ y: -10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveForm('customer')}
                className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer border border-gray-100 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Customer Support</h3>
                  <p className="text-gray-600 mb-6">
                    Have questions about our products or services? Need help with your account?
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium transition-colors hover:bg-blue-700"
                  >
                    Contact Us
                  </motion.button>
                </div>
              </motion.div>

              {/* Seller Card */}
              <motion.div
                whileHover={{ y: -10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveForm('seller')}
                className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer border border-gray-100 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Seller Inquiries</h3>
                  <p className="text-gray-600 mb-6">
                    Interested in becoming a seller? Have partnership questions?
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-green-600 text-white rounded-full font-medium transition-colors hover:bg-green-700"
                  >
                    Get Started
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: activeForm === 'customer' ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeForm === 'customer' ? 50 : -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">
                  {activeForm === 'customer' ? 'Customer Feedback' : 'Seller Inquiry'}
                </h2>
                <button
                  onClick={() => setActiveForm(null)}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {isClient && (
                activeForm === 'customer' ? <CustomerForm /> : <SellerForm />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}