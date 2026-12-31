// PaymentFailed.tsx
import { XCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';

export default function PaymentFailed() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-red-50 via-red-50 to-rose-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 max-w-md w-full text-center border border-red-100/60">
        {/* Icon with shake-in animation */}
        <motion.div
          initial={{ scale: 0.55, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 160,
            damping: 10,
            duration: 0.7,
          }}
          className="mb-8 inline-flex"
        >
          <XCircle className="w-24 h-24 md:w-28 md:h-28 text-red-500" strokeWidth={1.5} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
        >
          Payment Failed
        </motion.h1>

        {/* Message */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg text-gray-600 leading-relaxed mb-10"
        >
          Something went wrong with your payment.
          <br />
          No charges were made to your account.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <button
            onClick={() => navigate('/dashboard')}
            className=" w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95 order-2 sm:order-1"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="text-sm text-gray-500"
        >
          If the problem persists, please contact support.
        </motion.p>
      </div>
    </div>
  );
}