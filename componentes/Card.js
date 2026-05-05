export const Card = (producto) =>{
    return `
       <div class="bg-white rounded-2xl shadow-md p-4 transition border-4 border-orange-500 hover:border-red-500 hover:shadow-[0_0_25px_#ef4444]">
            <img 
            src = "${producto.image}"
            class = "h-40 w-full object-contain mb-4" />
            <h2 class = "text-lg font-semibold mb-2 line-clamp-2">${producto.title}</h2>
            <p class = "text-gray-500 line-clamp-2">${producto.description}</p>
           <span class = "text-yellow-400 font-bold text-lg line-clamp-2">Bs. ${producto.price}</span>
            <button 
            class = "btn-agregar w-full bg-yellow-500 hover:bg-orange-500 text-black font-bold py-2 px-4 rounded mt-4"
            data-id="${producto.id}"
            >
            Agregar al carrito
            </button>
            </div> 
    `
}
