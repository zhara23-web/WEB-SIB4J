export default function CardScheduleDestination () {
    return (
        <div className="bg-white border flex items-center justify-center text-black">

         {/* Arrow Left */}
        <button className="w-12 flex items-center justify-center text-gray-500 p-1 rounded-lg bg-white">
            <img src={"/arrow-narrow-left.svg"} />
        </button>

        {/* Active Date */}
      <div className="max-w-7xl px-4 py-2 border border-gray-300 bg-blue-50 relative">
        <p className="text-gray-400 text-1xl leading-none">Sen, 18 Mei 2026</p>
        <p className="font-bold text-2xl text-black leading-tight mt-1">5.246.755</p>
        {/* Garis biru bawah */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500"></div>
      </div> 

        {/* Item 2 */}
        <div className="max-w-7xl px-4 py-2 border border-gray-300">
            <p className="text-gray-500 text-1xl leading-none">Sel, 19 Mei 2026</p> 
            <p className="font-bold text-2xl   text-black leading-tight mt-1">
                IDR 3.450.678
            </p>
        </div>

        {/* Item 3 */}
        <div className="max-w-7xl px-4 py-2 border border-gray-300">
            <p className="text-gray-500 text-1xl leading-none">Rab, 20 Mei 2026</p>
            <p className="font-bold text-2xl text-black leading-tight mt-1">
                IDR 3.648.579
            </p>
        </div>

        {/* Item 4 */}
        <div className="max-w-7xl px-4 py-2 border border-gray-300">
            <p className="text-gray-500 text-1xl leading-none">Kam, 21 Mei 2026</p> 
            <p className="font-bold text-2xl text-black leading-tight mt-1">
                IDR 3.587.610
            </p>
        </div>  

        {/* Item 5 */}
        <div className="max-w-7xl px-4 py-2 border border-gray-300">
            <p className="text-gray-500 text-1xl leading-none">Jum, 22 Mei 2026</p>
            <p className="font-bold text-2xl text-black leading-tight mt-1">
                IDR 3.510.124
            </p>
        </div>  

        {/* Item 6 */}
        <div className="max-w-7xl px-4 py-2 border border-gray-300">
          <p className="text-gray-500 text-1xl leading-none">Sab, 23 Mei 2026</p>
          <p className="font-bold text-2xl text-black leading-tight mt-1">
            IDR 3.869.469
          </p>
        </div>
        
        {/* Item 7 */}
        <div className="max-w-7xl px-4 py-2 border border-gray-300">
          <p className="text-gray-500 text-1xl leading-none">Min, 24 Mei 2026</p>
            <p className="font-bold text-2xl text-black leading-tight mt-1">
            IDR 3.510.124
          </p>
        </div>

        {/* Arrow Right */}
        <button className="w-12 flex items-center justify-center text-gray-500 p-1 rounded-lg bg-white">
            <img src={"/arrow-narrow-right.svg"} />
        </button>

        </div>
    );
}   