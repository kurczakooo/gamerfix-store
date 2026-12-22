import repeat from "@lib/util/repeat"
import SkeletonSearchResultPreview from "@modules/skeletons/components/skeleton-search-preview"

const SkeletonSearchResultList = ({
  numberOfProducts = 4,
}: {
  numberOfProducts?: number
}) => {
  return (
    <ul
      className="grid grid-cols-1 w-full gap-y-4"
      data-testid="products-list-loader"
    >
      {repeat(numberOfProducts).map((index) => (
        <li key={index}>
          <SkeletonSearchResultPreview />
        </li>
      ))}
    </ul>
  )
}

export default SkeletonSearchResultList
