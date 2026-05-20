export default function Sidebar() {
    return (
        <div className="h-screen flex">
            <section className="w-72 bg-gray-500 p-4 h-full">
                <div className="flex justify-between"> 
                    <div className="flex gap-3">
                    <div className="bg-blue-600 px-3 flex items-center justify-center rounded-lg">
                    <img src={"/award.svg"} />
                    </div>
                    </div>
                <div>
                <h2 className="text-xl font-bold">Acme Inc</h2>
                <p>Enterprise</p>
                </div>
            <div>
                <img src={"/selector.svg"} />
            </div>
            </div>

            <div className="mt-8">
                <p className="font-bold">Platfrom</p>

            </div>
            </section>
        </div>
    );
}