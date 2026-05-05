export const Carrito = () => {
    return `
    <div class="max-w-6xl mx-auto px-4 py-6 mb-6">
        <div class="bg-[#120b08] border-2 border-orange-500 rounded-2xl p-5 shadow-[0_0_20px_#f97316]">
            
            <div class="flex flex-col sm:flex-row sm:justify-between gap-3 mb-4">
                <div>
                    <h2 class="text-2xl font-bold text-white">Carrito musical</h2>
                    <p class="text-sm text-yellow-400">
                        Productos en carrito: <span id="cantidadCarrito">0</span>
                    </p>
                </div>

                <button 
                    id="vaciarCarrito"
                    class="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg"
                >
                    Vaciar carrito
                </button>
            </div>

            <div id="itemsCarrito" class="mb-4 text-white">
                <p class="text-white mt-4">El carrito esta vacio</p>
            </div>

            <div class="border-t border-white/40 pt-6 mt-4">
                <p class="text-xl font-bold text-yellow-400">
                    Total: <span id="totalCarrito">Bs. 0.00</span>
                </p>
            </div>

        </div>
    </div>
    `;
};