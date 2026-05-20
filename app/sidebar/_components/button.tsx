export default function Button({name, icon}: {name: string, icon: string}) {
    return (
        <button className="text-white p-1 rounded-lg">
            <div 
            <img src={icon} />
        </button>
    );
}