import repeat from "@lib/util/repeat"
import SkeletonBuybackPreview from "@modules/skeletons/components/skeleton-buyback-preview"

const SkeletonBuybackGrid = ({
  numberOfProducts = 8,
}: {
  numberOfProducts?: number
}) => {
  return (
    <ul
      className="grid grid-cols-1 w-full small:grid-cols-3 gap-x-6 gap-y-6"
      data-testid="products-list-loader"
    >
      {repeat(numberOfProducts).map((index) => (
        <li key={index}>
          <SkeletonBuybackPreview />
        </li>
      ))}
    </ul>
  )
}

export default SkeletonBuybackGrid
