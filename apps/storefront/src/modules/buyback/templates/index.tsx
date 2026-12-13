import { Suspense } from "react"
import SkeletonBuybackGrid from "@modules/skeletons/templates/skeleton-buyback-grid"
import PaginatedItems from "./paginated-items"

const BuybackTemplate = ({
  page,
  search,
}: {
  page?: string
  search?: string
}) => {
  const pageNumber = page ? parseInt(page) : 1

  return (
    <div className="content-container" data-testid="category-container">
      <div className="px-2 py-6">
        <div className="mb-8 text-2xl-semi">
          <h1 data-testid="buyback-page-title">Skup produktów</h1>
        </div>
        <div className="mb-8 gap-2">
          <p>
            Sprzedaj nam konsole PlayStation, Xbox lub Nintendo, kontrolery
            DualSense, DualShock, Xbox oraz Joy-Con. Skupujemy także gry na PS5,
            PS4, Xbox oraz Nintendo. Zapoznaj się z naszą ofertą poniżej.
          </p>
          <p>
            Po wysyłce do nas sprzęt zostaje przetestowany oraz wyceniony, po
            czym dzwonimy do ciebie z naszą ofertą. Jeśli zgadzamy się na
            warunki sprzedaży wykonujemy przelew jeszcze tego samego dnia. Jeśli
            nie - odsyłamy sprzęt do ciebie.
          </p>
        </div>
        <Suspense fallback={<SkeletonBuybackGrid />}>
          <PaginatedItems page={pageNumber} search={search} />
        </Suspense>
      </div>
    </div>
  )
}

export default BuybackTemplate
