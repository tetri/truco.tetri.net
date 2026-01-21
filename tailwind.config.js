/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    // Cores principais
    'bg-gray-900', 'bg-gray-800', 'bg-blue-600', 'bg-blue-700', 'bg-blue-800', 'bg-red-600', 'bg-red-700', 'bg-red-800', 'bg-green-600', 'bg-orange-600', 'bg-orange-700',
    'text-white', 'text-gray-400', 'text-blue-400', 'text-red-400', 'text-green-400',
    'border-blue-500', 'border-red-500', 'border-gray-700', 'hover:bg-blue-700', 'hover:bg-red-700', 'hover:bg-gray-700',
    // Layout
    'min-h-screen', 'p-4', 'p-6', 'mb-6', 'mb-4', 'w-full', 'text-center', 'grid', 'grid-cols-2', 'gap-6', 'gap-4', 'gap-3', 'gap-2',
    // Espaçamento
    'space-y-3', 'space-y-2', 'space-y-6', 'mt-6', 'mb-3',
    // Tipografia
    'text-6xl', 'text-2xl', 'text-lg', 'font-bold', 'font-semibold', 'font-medium',
    // Bordas e arredondamento
    'rounded-lg', 'rounded', 'border-b', 'outline-none',
    // Animações
    'transition-colors', 'duration-300',
    // Estados
    'hover:bg-blue-700', 'hover:bg-red-700', 'hover:bg-gray-700', 'hover:bg-blue-800', 'hover:bg-red-800',
    // Barras de progresso
    'bg-blue-500', 'bg-red-500', 'h-2', 'rounded-full',
    // Animações
    'animate-pulse',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}