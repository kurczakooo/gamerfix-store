const SkeletonBuybackPreview = () => {
  return (
    <div className="animate-pulse flex flex-1 gap-2 shadow-elevation-card-rest rounded-large overflow-hidden">
      <div className="w-1/3 shrink-0">
        <div className="aspect-[4/4] w-full bg-gray-100 bg-ui-bg-subtle" />
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col items-end gap-2 pt-4 pr-4">
          <div className="h-5 w-3/4 rounded bg-gray-100" />
          <div className="h-5 w-1/3 rounded bg-gray-100" />
        </div>
      </div>
    </div>
  )
}

export default SkeletonBuybackPreview
