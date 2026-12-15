"use client"

import { Container } from "@modules/common/components/ui"
import Image from "next/image"

type ImageProps = {
  imageUrl: string
}

const BuybackItemImage = ({ imageUrl }: ImageProps) => {
  return (
    <div className="flex items-start relative">
      <div className="flex flex-col flex-1 gap-y-4">
        <div className="overflow-hidden rounded-rounded">
          <div className="flex touch-pan-y touch-pinch-zoom rounded-rounded">
            <Container className="relative mr-4 aspect-[29/34] w-full shrink-0 basis-full overflow-hidden bg-ui-bg-subtle">
              {!!imageUrl && (
                <Image
                  src={imageUrl}
                  priority={true}
                  className="absolute inset-0 rounded-rounded"
                  alt={`Product image`}
                  fill
                  sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
                  style={{
                    objectFit: "cover",
                  }}
                />
              )}
            </Container>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BuybackItemImage
