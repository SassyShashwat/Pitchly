const EmptySection = ({ title, hint, onAdd }) => (
    <div>
        <h3 className="font-headline-md text-body-lg font-bold text-primary mb-4">{title}</h3>
        <div className="border border-dashed border-outline-variant rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-body-sm text-body-sm text-on-surface-variant">{hint}</p>
            <button
                type="button"
                onClick={onAdd}
                className="font-body-sm text-body-sm text-primary font-semibold shrink-0"
            >
                Add in Update Startup
            </button>
        </div>
    </div>
)

export default EmptySection