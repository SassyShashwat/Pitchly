import { MdAdd, MdDeleteOutline } from "../../SolarIcons.jsx"

const inputClass = "w-full px-3 py-2 bg-surface-container-low border border-outline-variant rounded-lg text-body-sm font-body-md focus:outline-none focus:border-primary transition-colors duration-150"

const RoadmapEditor = ({ roadmap, onChange }) => {

    const updateItem = (index, field, value) => {
        onChange(roadmap.map((item, i) => (i === index ? { ...item, [field]: value } : item)))
    }

    const removeItem = (index) => onChange(roadmap.filter((_, i) => i !== index))

    const addItem = () => onChange([...roadmap, { period: "", title: "", description: "", done: false }])

    return (
        <div className="space-y-4">
            {roadmap.map((item, index) => (
                <div key={index} className="border border-outline-variant rounded-xl p-3 space-y-2">
                    <div className="flex items-center gap-2">
                        <input
                            className={`${inputClass} max-w-[9rem]`}
                            placeholder="Q4 2025"
                            maxLength={40}
                            value={item.period}
                            onChange={(e) => updateItem(index, "period", e.target.value)}
                        />
                        <input
                            className={inputClass}
                            placeholder="Milestone title"
                            maxLength={100}
                            value={item.title}
                            onChange={(e) => updateItem(index, "title", e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => removeItem(index)}
                            aria-label="Remove milestone"
                            className="w-9 h-9 rounded-lg border border-outline-variant center text-on-surface-variant shrink-0"
                        >
                            <MdDeleteOutline size={18} />
                        </button>
                    </div>

                    <textarea
                        className={`${inputClass} resize-none`}
                        rows={2}
                        placeholder="What does this milestone involve?"
                        maxLength={400}
                        value={item.description}
                        onChange={(e) => updateItem(index, "description", e.target.value)}
                    />

                    <label className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant cursor-pointer w-fit">
                        <input
                            type="checkbox"
                            checked={item.done}
                            onChange={(e) => updateItem(index, "done", e.target.checked)}
                            className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary/20"
                        />
                        Completed
                    </label>
                </div>
            ))}

            {roadmap.length < 12 && (
                <button
                    type="button"
                    onClick={addItem}
                    className="flex items-center gap-1 font-body-sm text-body-sm text-primary font-semibold"
                >
                    <MdAdd size={16} /> Add milestone
                </button>
            )}
        </div>
    )
}

export default RoadmapEditor