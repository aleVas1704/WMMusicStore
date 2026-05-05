export const Paginacion = () => {
    return `
    <div class="flex justify-center items-center gap-4 mt-8 mb-8" id="paginacion">
        <button 
            id="prev"
            class="px-4 py-2 bg-white text-black rounded-lg font-bold hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            Anterior
        </button>

        <span 
            id="paginaActual"
            class="font-bold text-white"
        ></span>

        <button 
            id="next"
            class="px-4 py-2 bg-white text-black rounded-lg font-bold hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            Siguiente
        </button>
    </div>`;
};