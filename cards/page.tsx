export default function Cardspage() {
    return (
        <div className="bg-gray-800 min-h-screen p-10 flex items-center justify-center">
            <div className="max-w-5xl w-full">
                <h1 className="text-3xl font-bold text-center text-gray-600 mb-10"></h1>


                    {/* Card 1 */}
                    <div className="bg-white p-2 rounded 2xl">
                        <div className="bg-blue-200 flex flex-col gap-3 w-72 hauto p-4 rounded-2xl">
                        <h1 className="text-2xl font-bold">Web Design</h1>
                        <p>Crafts engaging, user-friendly websites</p>
                        <div className="flex gap-2 flex-wrap">
                            <div className="bg-blue-300 p-1 text-xs">Landing page</div>
                            <div className="bg-blue-300 p-1 text-xs">Website</div>
                            <div className="bg-blue-300 p-1 text-xs">One page</div>
                        </div>
                    </div>

                    {/* Card 2 */}
                      <div className="bg-white p-2 rounded 2xl">
                        <div className="bg-orange-200 flex flex-col gap-3 w-72 hauto p-4 rounded-2xl"></div>
                        <h1 className="text-2xl font-bold">Graphic Design</h1>
                        <p>Create impactful visual and branding</p>
                        <div className="flex gap-2 flex-wrap">
                            <div className="bg-orange-300 p-1 text-xs">Packaging</div>
                            <div className="bg-orange-300 p-1 text-xs">Brand Identity</div>
                            <div className="bg-orange-300 p-1 text-xs">Illustration</div>
                            <div className="bg-orange-300 p-1 text-xs">Logo</div>
                            <div className="bg-orange-300 p-1 text-xs">Signage</div>
                        </div>
                    </div>
                    
                    {/* Card 3 */}
                    <div className="bg-white p-2 rounded 2xl">
                        <div className="bg-purple-200 flex flex-col gap-3 w-72 hauto p-4 rounded-2xl">
                        <h1 className="text-2xl font-bold">Developers</h1>
                        <p>Build Functional and scalable solutions</p>
                        <div className="flex gap-2 flex-wrap">
                            <div className="bg-purple-300 p-1 text-xs">Web Application</div>
                            <div className="bg-purple-300 p-1 text-xs">Mobile Apps</div>
                            <div className="bg-purple-300 p-1 text-xs">Database</div>
                            <div className="bg-purple-300 p-1 text-xs">Add-ons</div>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white p-2 rounded 2xl">
                         <div className="bg-green-200 flex flex-col gap-3 w-72 hauto p-4 rounded-2xl"></div>
                        <h1 className="text-2xl font-bold">Copywriting</h1>
                        <p>Delivers persuasive and creative content</p>
                        <div className="flex gap-2 flex-wrap">
                            <div className="bg-green-300 p-1 text-xs">Blog</div>
                            <div className="bg-green-300 p-1 text-xs">Video Script</div>
                            <div className="bg-green-300 p-1 text-xs">Sales Pages</div>
                            <div className="bg-green-300 p-1 text-xs">Slogans</div>
                        </div>
                </div>
                </div>
                </div>
            </div>
        </div>
    );
}